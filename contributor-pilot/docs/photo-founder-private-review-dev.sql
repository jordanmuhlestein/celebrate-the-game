-- Development-only CTG founder photograph queue (wkgyajmdxygnbfwxdgrz).
-- This does NOT approve, screen, promote, or publish a photo.
-- Deliberately NO procedure in this package can create safety clearances.
-- A separate, legally reviewed and operationally tested private safety worker
-- must produce them; absent such evidence, the founder queue stays empty.
BEGIN;

CREATE TABLE IF NOT EXISTS public.ctg_photo_founder_clearances (
  photo_id uuid PRIMARY KEY REFERENCES public.ctg_photo_submissions(photo_id) ON DELETE RESTRICT,
  original_sha256 text NOT NULL CHECK (original_sha256 ~ '^[a-f0-9]{64}$'),
  safe_derivative_path text NOT NULL UNIQUE CHECK (
    safe_derivative_path ~ '^safe/[0-9a-f-]{36}/[A-Za-z0-9_-]+[.]webp$'
  ),
  malware_engine text NOT NULL CHECK (length(btrim(malware_engine)) BETWEEN 2 AND 120),
  malware_receipt_ref text NOT NULL CHECK (length(btrim(malware_receipt_ref)) BETWEEN 12 AND 220),
  technical_scanned_at timestamptz NOT NULL,
  sanitization_worker_version text NOT NULL CHECK (length(btrim(sanitization_worker_version)) BETWEEN 2 AND 120),
  metadata_removed boolean NOT NULL CHECK (metadata_removed = true),
  decoded_safe_preview boolean NOT NULL CHECK (decoded_safe_preview = true),
  preclearance_protocol text NOT NULL CHECK (length(btrim(preclearance_protocol)) BETWEEN 8 AND 160),
  preclearance_receipt_ref text NOT NULL CHECK (length(btrim(preclearance_receipt_ref)) BETWEEN 12 AND 220),
  precleared_at timestamptz NOT NULL,
  release_recorded_at timestamptz NOT NULL DEFAULT now(),
  CHECK (technical_scanned_at <= release_recorded_at + interval '1 minute'),
  CHECK (precleared_at <= release_recorded_at + interval '1 minute')
);
ALTER TABLE public.ctg_photo_founder_clearances ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.ctg_photo_founder_clearances FROM PUBLIC, anon, authenticated;
GRANT SELECT,INSERT ON public.ctg_photo_founder_clearances TO service_role;

CREATE TABLE IF NOT EXISTS public.ctg_photo_editorial_decisions (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  photo_id uuid NOT NULL REFERENCES public.ctg_photo_submissions(photo_id) ON DELETE RESTRICT,
  founder_id uuid NOT NULL,
  action text NOT NULL CHECK (action IN ('approve_library','needs_follow_up','decline')),
  note text NOT NULL DEFAULT '' CHECK (length(note) <= 3000),
  reviewed_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ctg_photo_editorial_history_idx
 ON public.ctg_photo_editorial_decisions (photo_id,reviewed_at DESC,id DESC);
ALTER TABLE public.ctg_photo_editorial_decisions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.ctg_photo_editorial_decisions FROM PUBLIC, anon, authenticated;
GRANT SELECT,INSERT ON public.ctg_photo_editorial_decisions TO service_role;
GRANT USAGE ON SEQUENCE public.ctg_photo_editorial_decisions_id_seq TO service_role;

-- The view does not include originals, quarantine paths, email/session digests,
-- identifying IPs, or private license text. It is SERVICE ROLE ONLY.
-- Using security_invoker avoids inadvertently bypassing underlying RLS.
CREATE OR REPLACE VIEW public.ctg_photo_founder_ready
WITH (security_invoker=true,security_barrier=true)
AS SELECT
 p.photo_id,
 r.school_name,
 r.caption,
 r.original_filename,
 p.created_at,
 l.photographer_name,
 l.photographer_credit,
 l.credit_preference,
 l.identifiable_people,
 l.identifiable_children,
 l.license_version,
 c.safe_derivative_path,
 c.preclearance_protocol,
 c.release_recorded_at,
 COALESCE(d.action,'awaiting_review') AS editorial_status,
 d.reviewed_at AS last_reviewed_at
FROM public.ctg_photo_submissions p
JOIN public.ctg_photo_upload_reservations r
 ON r.photo_id = p.photo_id AND r.state='stored'
 AND r.object_path=p.object_path
 AND r.received_sha256=p.verified_sha256
JOIN public.ctg_photo_license_acceptances l
 ON l.photo_id=p.photo_id
 AND l.photo_sha256=p.verified_sha256
 AND l.license_version='ctg-photo-license-v3'
 AND l.official_social_media=true
 AND l.website_editorial=true
 AND l.consent_attested=true
JOIN public.ctg_photo_license_versions v
 ON v.version=l.license_version
 AND v.text_sha256=l.license_text_sha256
 AND v.full_text=l.license_text_snapshot
JOIN public.ctg_photo_founder_clearances c
 ON c.photo_id=p.photo_id
 AND c.original_sha256=p.verified_sha256
 AND c.safe_derivative_path LIKE 'safe/'||p.photo_id::text||'/%'
-- A clean malware receipt alone is never sufficient, but it is now required.
-- No code in this dashboard creates these receipts or unlawful-content clearance.
JOIN public.ctg_photo_technical_malware_receipts malware
 ON malware.photo_id=p.photo_id
 AND malware.original_sha256=p.verified_sha256
 AND malware.verdict='clean'
 AND malware.engine_version=c.malware_engine
 AND malware.scanned_at<=c.release_recorded_at
JOIN storage.objects object
 ON object.bucket_id='ctg-fan-photo-safe-previews'
 AND object.name=c.safe_derivative_path
JOIN storage.buckets bucket
 ON bucket.id=object.bucket_id AND bucket.public=false
LEFT JOIN LATERAL (
 SELECT ed.action, ed.reviewed_at
 FROM public.ctg_photo_editorial_decisions ed
 WHERE ed.photo_id=p.photo_id
 ORDER BY ed.reviewed_at DESC, ed.id DESC
 LIMIT 1
) d ON true
WHERE p.screening_state='safe_for_review'
 AND p.safety_screened_at IS NOT NULL
 AND p.verified_sha256 IS NOT NULL
 AND l.identifiable_children=false -- founder child-photo review policy still unresolved
 AND NOT EXISTS(
   SELECT 1 FROM public.ctg_photo_rights_withdrawals w WHERE w.photo_id=p.photo_id
 );
REVOKE ALL ON public.ctg_photo_founder_ready FROM PUBLIC,anon,authenticated;
GRANT SELECT ON public.ctg_photo_founder_ready TO service_role;

-- Atomic editorial review records. These are NOT publication decisions.
CREATE OR REPLACE FUNCTION public.ctg_photo_editorial_decide(
 p_photo_id uuid, p_founder_id uuid, p_action text, p_note text
) RETURNS boolean
LANGUAGE plpgsql SECURITY INVOKER SET search_path=''
AS $fn$
DECLARE v_ready boolean;
BEGIN
 IF p_photo_id IS NULL OR p_founder_id IS NULL
 OR p_action NOT IN ('approve_library','needs_follow_up','decline')
 OR p_note IS NULL OR length(p_note)>3000
 THEN RETURN false; END IF;

 -- Prevent two decisions racing with the underlying safety-state update.
 PERFORM 1 FROM public.ctg_photo_submissions
 WHERE photo_id=p_photo_id FOR UPDATE;
 IF NOT FOUND THEN RETURN false; END IF;

 SELECT true INTO v_ready FROM public.ctg_photo_founder_ready
 WHERE photo_id=p_photo_id;
 IF v_ready IS DISTINCT FROM true THEN RETURN false; END IF;
 INSERT INTO public.ctg_photo_editorial_decisions
   (photo_id,founder_id,action,note)
 VALUES (p_photo_id,p_founder_id,p_action,p_note);
 RETURN true;
END;
$fn$;
REVOKE ALL ON FUNCTION public.ctg_photo_editorial_decide(uuid,uuid,text,text)
 FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.ctg_photo_editorial_decide(uuid,uuid,text,text)
 TO service_role;
COMMIT;

-- No new rows reach ctg_photo_founder_ready without:
-- valid photo license, stored reservation, proper safe derivative path,
-- metadata-stripped and malware-screened private safety receipt,
-- an independently approved lawful-content preclearance process,
-- safety promotion to safe_for_review, and no rights withdrawal.
-- No route/worker for creating such clearance exists today.
