-- Apply only to CTG development. Only the trusted fixture/preview operator
-- may register re-encoded derivatives in this staging queue.
BEGIN;

CREATE TABLE public.ctg_photo_first_look_candidates (
  photo_id uuid PRIMARY KEY REFERENCES public.ctg_photo_submissions(photo_id),
  original_sha256 text NOT NULL CHECK (original_sha256 ~ '^[a-f0-9]{64}$'),
  preview_sha256 text NOT NULL CHECK (preview_sha256 ~ '^[a-f0-9]{64}$'),
  preview_path text NOT NULL UNIQUE CHECK (
    preview_path ~ ('^safe/' || photo_id::text || '/[A-Za-z0-9_-]+[.]webp$')
  ),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.ctg_photo_first_look_decisions (
  photo_id uuid PRIMARY KEY REFERENCES public.ctg_photo_first_look_candidates(photo_id),
  reviewer_id uuid NOT NULL,
  action text NOT NULL CHECK (action IN ('clear','reject','hold')),
  decided_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ctg_photo_first_look_candidates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ctg_photo_first_look_decisions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.ctg_photo_first_look_candidates, public.ctg_photo_first_look_decisions
  FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT ON public.ctg_photo_first_look_candidates, public.ctg_photo_first_look_decisions
  TO service_role;

CREATE VIEW public.ctg_photo_first_look_pending
WITH (security_invoker = true, security_barrier = true) AS
SELECT c.photo_id, c.original_sha256, c.preview_sha256, c.preview_path, c.created_at,
       m.engine_version, m.scanned_at
FROM public.ctg_photo_first_look_candidates c
JOIN public.ctg_photo_submissions p USING (photo_id)
JOIN public.ctg_photo_upload_reservations r ON r.photo_id = p.photo_id
  AND r.state = 'stored' AND r.object_path = p.object_path AND r.received_sha256 = c.original_sha256
JOIN public.ctg_photo_technical_malware_receipts m ON m.photo_id = c.photo_id
  AND m.original_sha256 = c.original_sha256 AND m.verdict = 'clean'
JOIN public.ctg_photo_license_acceptances l ON l.photo_id = c.photo_id
  AND l.photo_sha256 = c.original_sha256 AND l.license_version = 'ctg-photo-license-v3'
  AND l.consent_attested AND l.website_editorial
JOIN storage.objects o ON o.bucket_id = 'ctg-fan-photo-safe-previews' AND o.name = c.preview_path
JOIN storage.buckets b ON b.id = o.bucket_id AND NOT b.public
WHERE p.screening_state = 'awaiting_scan'
  AND EXISTS (SELECT 1 FROM public.ctg_photo_launch_settings WHERE id = 1 AND paused)
  AND NOT EXISTS (SELECT 1 FROM public.ctg_photo_first_look_decisions d WHERE d.photo_id = c.photo_id)
  AND NOT EXISTS (SELECT 1 FROM public.ctg_photo_safety_holds h WHERE h.photo_id = c.photo_id)
  AND NOT EXISTS (SELECT 1 FROM public.ctg_photo_rights_withdrawals w WHERE w.photo_id = c.photo_id);
REVOKE ALL ON public.ctg_photo_first_look_pending FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.ctg_photo_first_look_pending TO service_role;

-- Keep the existing scanner evidence path and add explicit manual evidence.
CREATE OR REPLACE FUNCTION public.ctg_enforce_photo_review_gate()
RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $gate$
BEGIN
  IF NEW.screening_state <> 'safe_for_review' THEN RETURN NEW; END IF;
  IF NEW.verified_sha256 IS NULL OR NEW.safety_screened_at IS NULL THEN
    RAISE EXCEPTION 'Image requires verified digest and screening timestamp';
  END IF;
  IF EXISTS (
    SELECT 1 FROM public.ctg_photo_screening_evidence e
    JOIN public.ctg_photo_license_acceptances a ON a.photo_id = e.photo_id
    WHERE e.photo_id = NEW.photo_id AND e.original_sha256 = NEW.verified_sha256
      AND a.photo_sha256 = NEW.verified_sha256 AND e.scanned_at <= NEW.safety_screened_at
      AND e.decode_passed AND e.malware_passed AND e.illegal_content_precheck_passed
      AND e.ai_moderation_passed AND e.exif_removed
  ) OR EXISTS (
    SELECT 1 FROM public.ctg_photo_first_look_decisions d
    JOIN public.ctg_photo_first_look_candidates c USING (photo_id)
    JOIN public.ctg_photo_founder_clearances f USING (photo_id)
    JOIN public.ctg_photo_license_acceptances a USING (photo_id)
    JOIN public.ctg_photo_technical_malware_receipts m USING (photo_id)
    WHERE d.photo_id = NEW.photo_id AND d.action = 'clear'
      AND c.original_sha256 = NEW.verified_sha256 AND f.original_sha256 = c.original_sha256
      AND a.photo_sha256 = c.original_sha256 AND m.original_sha256 = c.original_sha256
      AND m.verdict = 'clean' AND f.safe_derivative_path = c.preview_path
      AND EXISTS (SELECT 1 FROM public.ctg_photo_launch_settings WHERE id = 1 AND paused)
      AND NOT EXISTS (SELECT 1 FROM public.ctg_photo_safety_holds h WHERE h.photo_id = d.photo_id)
      AND NOT EXISTS (SELECT 1 FROM public.ctg_photo_rights_withdrawals w WHERE w.photo_id = d.photo_id)
  ) THEN RETURN NEW; END IF;
  RAISE EXCEPTION 'Image cannot enter founder queue without verified screening and license';
END;
$gate$;

CREATE FUNCTION public.ctg_photo_first_look_decide(p_photo_id uuid, p_reviewer uuid, p_action text)
RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path = '' AS $fn$
DECLARE candidate public.ctg_photo_first_look_pending%ROWTYPE;
BEGIN
  IF p_reviewer IS NULL OR p_action IS NULL OR p_action NOT IN ('clear','reject','hold') THEN
    RETURN false;
  END IF;
  PERFORM 1 FROM public.ctg_photo_submissions WHERE photo_id = p_photo_id FOR UPDATE;
  IF NOT FOUND THEN RETURN false; END IF;
  IF EXISTS (SELECT 1 FROM public.ctg_photo_first_look_decisions
             WHERE photo_id = p_photo_id AND reviewer_id = p_reviewer AND action = p_action) THEN
    RETURN true;
  END IF;

  IF p_action = 'hold' THEN
    -- A safety concern can arrive after a withdrawal or a concurrent clearance.
    IF NOT EXISTS (SELECT 1 FROM public.ctg_photo_first_look_candidates WHERE photo_id = p_photo_id) THEN
      RETURN false;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM public.ctg_photo_safety_holds WHERE photo_id = p_photo_id)
       AND NOT public.ctg_photo_place_safety_hold(p_photo_id, p_reviewer, 'content_safety_escalation') THEN
      RETURN false;
    END IF;
    INSERT INTO public.ctg_photo_first_look_decisions VALUES (p_photo_id,p_reviewer,p_action,now())
      ON CONFLICT DO NOTHING;
    RETURN true;
  END IF;

  SELECT * INTO candidate FROM public.ctg_photo_first_look_pending WHERE photo_id = p_photo_id;
  IF NOT FOUND THEN RETURN false; END IF;
  INSERT INTO public.ctg_photo_first_look_decisions VALUES (p_photo_id,p_reviewer,p_action,now());
  IF p_action = 'clear' THEN
    INSERT INTO public.ctg_photo_founder_clearances (
      photo_id,original_sha256,safe_derivative_path,malware_engine,malware_receipt_ref,
      technical_scanned_at,sanitization_worker_version,metadata_removed,decoded_safe_preview,
      preclearance_protocol,preclearance_receipt_ref,precleared_at
    ) VALUES (
      p_photo_id,candidate.original_sha256,candidate.preview_path,candidate.engine_version,
      'technical:' || p_photo_id,candidate.scanned_at,'staging-fixture-v1',true,true,
      'manual-first-look-staging-v1','manual:' || p_photo_id,now()
    );
    UPDATE public.ctg_photo_submissions SET screening_state = 'scanning' WHERE photo_id = p_photo_id;
    UPDATE public.ctg_photo_submissions SET screening_state = 'safe_for_review',
      verified_sha256 = candidate.original_sha256, safety_screened_at = now()
    WHERE photo_id = p_photo_id;
  ELSE
    UPDATE public.ctg_photo_submissions SET screening_state = 'rejected' WHERE photo_id = p_photo_id;
  END IF;
  RETURN true;
END;
$fn$;
REVOKE ALL ON FUNCTION public.ctg_photo_first_look_decide(uuid,uuid,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.ctg_photo_first_look_decide(uuid,uuid,text) TO service_role;
CREATE TABLE public.ctg_photo_staging_report_receipts (
  photo_id uuid PRIMARY KEY REFERENCES public.ctg_photo_safety_holds(photo_id),
  reviewer_id uuid NOT NULL,
  receipt text NOT NULL CHECK (receipt ~ '^TEST-[A-Za-z0-9-]{1,64}$'),
  recorded_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ctg_photo_staging_report_receipts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.ctg_photo_staging_report_receipts FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT ON public.ctg_photo_staging_report_receipts TO service_role;
COMMIT;
