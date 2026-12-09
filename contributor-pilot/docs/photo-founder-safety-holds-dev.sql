-- CTG development contributor project ONLY: wkgyajmdxygnbfwxdgrz.
-- Founder-initiated safety holds: one-way, private, no automatic release.
-- This migration does NOT permit founder access to unsafe image originals.
BEGIN;
CREATE TABLE IF NOT EXISTS public.ctg_photo_safety_holds (
  photo_id uuid PRIMARY KEY REFERENCES public.ctg_photo_submissions(photo_id)
    ON DELETE RESTRICT,
  held_by uuid NOT NULL,
  reason text NOT NULL CHECK (
    reason IN ('privacy_concern','rights_dispute','technical_recheck',
               'content_safety_escalation')
  ),
  held_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ctg_photo_safety_holds ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.ctg_photo_safety_holds FROM PUBLIC,anon,authenticated;
GRANT SELECT,INSERT ON public.ctg_photo_safety_holds TO service_role;

CREATE OR REPLACE FUNCTION public.ctg_photo_place_safety_hold(
  p_photo_id uuid, p_founder_id uuid, p_reason text
) RETURNS boolean
LANGUAGE plpgsql SECURITY INVOKER SET search_path=''
AS $fn$
DECLARE v_state text;
BEGIN
  IF p_photo_id IS NULL OR p_founder_id IS NULL
     OR p_reason IS NULL OR p_reason NOT IN (
       'privacy_concern','rights_dispute','technical_recheck',
       'content_safety_escalation')
  THEN RETURN false; END IF;

  -- Serialize with photo safety-state changes and editor decisions.
  SELECT screening_state INTO v_state
    FROM public.ctg_photo_submissions
    WHERE photo_id=p_photo_id FOR UPDATE;
  IF NOT FOUND THEN RETURN false; END IF;

  INSERT INTO public.ctg_photo_safety_holds(photo_id,held_by,reason)
  VALUES(p_photo_id,p_founder_id,p_reason)
  ON CONFLICT DO NOTHING;
  IF NOT FOUND THEN RETURN false; END IF;

  -- The existing guarded state machine allows a hold to quarantine an
  -- awaiting_scan/scanning/safe_for_review photo. It never reopens one.
  IF v_state IN ('awaiting_scan','scanning','safe_for_review') THEN
    UPDATE public.ctg_photo_submissions
    SET screening_state='quarantined',
        screening_details=screening_details ||
          jsonb_build_object('founder_safety_hold',true)
    WHERE photo_id=p_photo_id;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'Failed to quarantine held photo';
    END IF;
  END IF;
  RETURN true;
END;
$fn$;
REVOKE ALL ON FUNCTION public.ctg_photo_place_safety_hold(uuid,uuid,text)
 FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.ctg_photo_place_safety_hold(uuid,uuid,text)
 TO service_role;

-- Review eligibility requires ALL independent technical, lawful-content,
-- rights and safe-derivative gates AND the absence of any safety hold.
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
 ON r.photo_id=p.photo_id AND r.state='stored'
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
 SELECT ed.action,ed.reviewed_at
 FROM public.ctg_photo_editorial_decisions ed
 WHERE ed.photo_id=p.photo_id
 ORDER BY ed.reviewed_at DESC,ed.id DESC
 LIMIT 1
) d ON true
WHERE p.screening_state='safe_for_review'
 AND p.safety_screened_at IS NOT NULL
 AND p.verified_sha256 IS NOT NULL
 AND l.identifiable_children=false
 AND NOT EXISTS(
   SELECT 1 FROM public.ctg_photo_rights_withdrawals w
   WHERE w.photo_id=p.photo_id
 )
 AND NOT EXISTS(
   SELECT 1 FROM public.ctg_photo_safety_holds h
   WHERE h.photo_id=p.photo_id
 );
REVOKE ALL ON public.ctg_photo_founder_ready FROM PUBLIC,anon,authenticated;
GRANT SELECT ON public.ctg_photo_founder_ready TO service_role;
COMMIT;

-- The hold has NO release API. Evidence/incident preservation and qualified
-- review are required before any future re-clearance process may be designed.
-- No stored originals or derivatives are deleted here.
