-- CTG CONTRIBUTOR DEVELOPMENT PROJECT ONLY: wkgyajmdxygnbfwxdgrz.
-- Identity-bound, account-free photographer/authorized submitter withdrawal.
-- This schema does not upload, moderate, promote or publish any photograph.
BEGIN;

-- Each email digest is rate limited without keeping raw email or guessed IDs.
CREATE TABLE IF NOT EXISTS public.ctg_photo_withdrawal_rate_windows (
  email_digest text NOT NULL CHECK(email_digest ~ '^[a-f0-9]{64}$'),
  window_start timestamptz NOT NULL,
  attempt_count integer NOT NULL DEFAULT 1 CHECK(attempt_count BETWEEN 1 AND 100),
  PRIMARY KEY (email_digest,window_start)
);
ALTER TABLE public.ctg_photo_withdrawal_rate_windows ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.ctg_photo_withdrawal_rate_windows FROM PUBLIC,anon,authenticated;
GRANT SELECT,INSERT,UPDATE ON public.ctg_photo_withdrawal_rate_windows TO service_role;

-- When CTG's own publication is ever enabled, these tasks require an explicit
-- founder audit of CTG-owned website and official social accounts. They do
-- NOT represent automatic deletion of third-party reposts or prior downloads.
CREATE TABLE IF NOT EXISTS public.ctg_photo_retraction_tasks (
  photo_id uuid NOT NULL REFERENCES public.ctg_photo_submissions(photo_id)
    ON DELETE RESTRICT,
  channel text NOT NULL CHECK(channel IN ('ctg_website','ctg_official_social')),
  created_at timestamptz NOT NULL DEFAULT now(),
  status text NOT NULL DEFAULT 'needs_ctg_audit'
    CHECK(status IN ('needs_ctg_audit','reviewed')),
  resolution text CHECK(resolution IN ('not_published','removed_from_ctg_owned_channel')),
  resolution_note text NOT NULL DEFAULT '' CHECK(length(resolution_note)<=1000),
  reviewed_by uuid,
  reviewed_at timestamptz,
  PRIMARY KEY(photo_id,channel),
  CHECK(
    (status='needs_ctg_audit' AND resolution IS NULL
      AND reviewed_by IS NULL AND reviewed_at IS NULL)
    OR
    (status='reviewed' AND resolution IS NOT NULL
      AND reviewed_by IS NOT NULL AND reviewed_at IS NOT NULL)
  )
);
CREATE INDEX IF NOT EXISTS ctg_photo_retraction_pending_idx
 ON public.ctg_photo_retraction_tasks(status,created_at);
ALTER TABLE public.ctg_photo_retraction_tasks ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.ctg_photo_retraction_tasks FROM PUBLIC,anon,authenticated;
GRANT SELECT,INSERT,UPDATE ON public.ctg_photo_retraction_tasks TO service_role;

CREATE TABLE IF NOT EXISTS public.ctg_photo_retraction_events (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  photo_id uuid NOT NULL REFERENCES public.ctg_photo_submissions(photo_id)
    ON DELETE RESTRICT,
  channel text NOT NULL CHECK(channel IN ('ctg_website','ctg_official_social')),
  founder_id uuid NOT NULL,
  resolution text NOT NULL CHECK(resolution IN ('not_published','removed_from_ctg_owned_channel')),
  note text NOT NULL DEFAULT '' CHECK(length(note)<=1000),
  reviewed_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ctg_photo_retraction_events ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.ctg_photo_retraction_events FROM PUBLIC,anon,authenticated;
GRANT SELECT,INSERT ON public.ctg_photo_retraction_events TO service_role;
GRANT USAGE ON SEQUENCE public.ctg_photo_retraction_events_id_seq TO service_role;

-- Established withdrawals are permanent in the v3 receipt system.
-- Future permissions must be a NEW signed grant and an independent review,
-- never a silent DELETE or UPDATE of the withdrawal record.
CREATE OR REPLACE FUNCTION public.ctg_photo_withdrawal_immutable()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER
SET search_path=''
AS $guard$
BEGIN
  RAISE EXCEPTION 'Recorded CTG photo withdrawal cannot be edited or deleted';
END;
$guard$;
DROP TRIGGER IF EXISTS ctg_photo_withdrawal_immutable_trigger
  ON public.ctg_photo_rights_withdrawals;
CREATE TRIGGER ctg_photo_withdrawal_immutable_trigger
  BEFORE UPDATE OR DELETE ON public.ctg_photo_rights_withdrawals
  FOR EACH ROW EXECUTE FUNCTION public.ctg_photo_withdrawal_immutable();

CREATE OR REPLACE FUNCTION public.ctg_photo_verified_withdraw(
  p_photo_id uuid, p_session_digest text, p_reason text DEFAULT NULL
) RETURNS boolean
LANGUAGE plpgsql SECURITY INVOKER
SET search_path=''
AS $withdraw$
DECLARE
  v_email text;
  v_count integer;
  v_photo_state text;
  v_window timestamptz;
BEGIN
  IF p_photo_id IS NULL OR p_session_digest IS NULL
    OR p_session_digest !~ '^[a-f0-9]{64}$'
    OR (p_reason IS NOT NULL AND
       (length(p_reason)>500 OR p_reason ~ '[[:cntrl:]]'))
  THEN RETURN false; END IF;

  -- Trust ONLY a live, single-browser email proof already verified by the
  -- service's same-origin cookie path. A photo UUID is NOT authorization.
  SELECT s.email_digest INTO v_email
  FROM public.ctg_photo_email_sessions s
  WHERE s.session_digest=p_session_digest
    AND s.revoked_at IS NULL AND s.expires_at>now()
  FOR SHARE;
  IF NOT FOUND THEN RETURN false; END IF;

  -- Serialized window limits: maximum 8 verified requests per address/hour,
  -- including guesses and duplicates; no raw email nor guessed photo ID stored.
  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('ctg-photo-withdraw:'||v_email,0)
  );
  v_window:=date_trunc('hour',now());
  INSERT INTO public.ctg_photo_withdrawal_rate_windows
    (email_digest,window_start,attempt_count)
  VALUES(v_email,v_window,1)
  ON CONFLICT(email_digest,window_start)
  DO UPDATE SET attempt_count=least(100,public.ctg_photo_withdrawal_rate_windows.attempt_count+1)
  RETURNING attempt_count INTO v_count;
  IF v_count>8 THEN RETURN false; END IF;

  SELECT p.screening_state INTO v_photo_state
  FROM public.ctg_photo_submissions p
  JOIN public.ctg_photo_upload_reservations r
    ON r.photo_id=p.photo_id
    AND r.object_path=p.object_path
    AND r.state='stored'
  WHERE p.photo_id=p_photo_id AND r.email_digest=v_email
  FOR UPDATE OF p;
  IF NOT FOUND THEN RETURN false; END IF;

  -- Check again under the photo lock; withdrawals are one-time permanent
  -- facts and cannot be reversed merely by resubmitting an old consent.
  IF EXISTS (
    SELECT 1 FROM public.ctg_photo_rights_withdrawals
    WHERE photo_id=p_photo_id
  ) THEN RETURN false; END IF;
  INSERT INTO public.ctg_photo_rights_withdrawals
    (photo_id,reason,source,recorded_by)
  VALUES(
    p_photo_id,NULLIF(btrim(p_reason),''),
    'photographer_request','verified-submission-email'
  );

  IF v_photo_state IN ('awaiting_scan','scanning','safe_for_review') THEN
    UPDATE public.ctg_photo_submissions
    SET screening_state='quarantined',
        screening_details=screening_details ||
          jsonb_build_object('verified_withdrawal',true)
    WHERE photo_id=p_photo_id;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'CTG photo withdrawal could not quarantine image';
    END IF;
  END IF;

  INSERT INTO public.ctg_photo_retraction_tasks(photo_id,channel)
  VALUES (p_photo_id,'ctg_website'),(p_photo_id,'ctg_official_social');
  RETURN true;
END;
$withdraw$;
REVOKE ALL ON FUNCTION public.ctg_photo_verified_withdraw(uuid,text,text)
 FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.ctg_photo_verified_withdraw(uuid,text,text)
 TO service_role;

-- Human founder audit, never a claim of global internet-wide removal.
CREATE OR REPLACE FUNCTION public.ctg_photo_record_retraction_review(
  p_photo_id uuid,p_founder_id uuid,p_channel text,
  p_resolution text,p_note text
) RETURNS boolean
LANGUAGE plpgsql SECURITY INVOKER SET search_path=''
AS $review$
DECLARE v_status text;
BEGIN
  IF p_photo_id IS NULL OR p_founder_id IS NULL
    OR p_channel NOT IN ('ctg_website','ctg_official_social')
    OR p_resolution NOT IN ('not_published','removed_from_ctg_owned_channel')
    OR p_note IS NULL OR length(p_note)>1000
    OR p_note ~ '[[:cntrl:]]'
  THEN RETURN false; END IF;

  SELECT t.status INTO v_status
  FROM public.ctg_photo_retraction_tasks t
  WHERE t.photo_id=p_photo_id AND t.channel=p_channel
  FOR UPDATE;
  IF NOT FOUND OR v_status<>'needs_ctg_audit' THEN RETURN false; END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.ctg_photo_rights_withdrawals w
    WHERE w.photo_id=p_photo_id AND w.source='photographer_request'
  ) THEN RETURN false; END IF;

  UPDATE public.ctg_photo_retraction_tasks SET
    status='reviewed',resolution=p_resolution,
    resolution_note=btrim(p_note),reviewed_by=p_founder_id,
    reviewed_at=now()
  WHERE photo_id=p_photo_id AND channel=p_channel
    AND status='needs_ctg_audit';
  IF NOT FOUND THEN RETURN false; END IF;

  INSERT INTO public.ctg_photo_retraction_events
    (photo_id,channel,founder_id,resolution,note)
  VALUES(p_photo_id,p_channel,p_founder_id,p_resolution,btrim(p_note));
  RETURN true;
END;
$review$;
REVOKE ALL ON FUNCTION public.ctg_photo_record_retraction_review(
 uuid,uuid,text,text,text
) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.ctg_photo_record_retraction_review(
 uuid,uuid,text,text,text
) TO service_role;
COMMIT;

-- Operational note: this is a development-only schema package.
-- No live contributor withdrawal UI, email verification, publishing or
-- social platform removal is authorized by applying it.
