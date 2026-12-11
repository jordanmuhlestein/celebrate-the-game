-- Contributor DEVELOPMENT database ONLY: wkgyajmdxygnbfwxdgrz
-- GitHub draft PR #74. This does not enable any public email or photo upload.
-- Security: hash-only challenge records; server-side issuance and consumption
-- with atomic rate limits and single-use session creation.
BEGIN;
CREATE TABLE IF NOT EXISTS public.ctg_photo_email_challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email_digest text NOT NULL CHECK (email_digest ~ '^[a-f0-9]{64}$'),
  visitor_digest text NOT NULL CHECK (visitor_digest ~ '^[a-f0-9]{64}$'),
  token_digest text NOT NULL UNIQUE CHECK (token_digest ~ '^[a-f0-9]{64}$'),
  issued_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '20 minutes'),
  used_at timestamptz,
  CHECK (expires_at > issued_at)
);
CREATE INDEX IF NOT EXISTS ctg_photo_email_by_email_time
  ON public.ctg_photo_email_challenges (email_digest, issued_at DESC);
CREATE INDEX IF NOT EXISTS ctg_photo_email_by_visitor_time
  ON public.ctg_photo_email_challenges (visitor_digest, issued_at DESC);

CREATE TABLE IF NOT EXISTS public.ctg_photo_email_sessions (
  session_digest text PRIMARY KEY CHECK (session_digest ~ '^[a-f0-9]{64}$'),
  email_digest text NOT NULL CHECK (email_digest ~ '^[a-f0-9]{64}$'),
  verified_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '24 hours'),
  revoked_at timestamptz,
  CHECK (expires_at > verified_at)
);
CREATE INDEX IF NOT EXISTS ctg_photo_sessions_by_email
  ON public.ctg_photo_email_sessions (email_digest, verified_at DESC);

ALTER TABLE public.ctg_photo_email_challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ctg_photo_email_sessions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.ctg_photo_email_challenges, public.ctg_photo_email_sessions
  FROM PUBLIC, anon, authenticated;
GRANT SELECT,INSERT,UPDATE,DELETE ON TABLE
  public.ctg_photo_email_challenges, public.ctg_photo_email_sessions TO service_role;

CREATE OR REPLACE FUNCTION public.ctg_photo_email_issue(
  p_email_digest text, p_visitor_digest text, p_token_digest text
) RETURNS uuid
LANGUAGE plpgsql SECURITY INVOKER SET search_path = ''
AS $fn$
DECLARE v_id uuid;
BEGIN
  IF p_email_digest IS NULL OR p_email_digest !~ '^[a-f0-9]{64}$'
    OR p_visitor_digest IS NULL OR p_visitor_digest !~ '^[a-f0-9]{64}$'
    OR p_token_digest IS NULL OR p_token_digest !~ '^[a-f0-9]{64}$'
  THEN RETURN NULL; END IF;
  -- Locks serialize concurrent requests for one address or visitor.
  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('ctg-photo-email:' || p_email_digest, 0));
  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('ctg-photo-visitor:' || p_visitor_digest, 0));
  IF EXISTS (
    SELECT 1 FROM public.ctg_photo_email_challenges
    WHERE email_digest = p_email_digest
      AND issued_at > now() - interval '10 minutes'
  ) OR (
    SELECT count(*) FROM public.ctg_photo_email_challenges
    WHERE email_digest = p_email_digest
      AND issued_at > now() - interval '24 hours'
  ) >= 4 OR (
    SELECT count(*) FROM public.ctg_photo_email_challenges
    WHERE visitor_digest = p_visitor_digest
      AND issued_at > now() - interval '24 hours'
  ) >= 12
  THEN RETURN NULL; END IF;

  INSERT INTO public.ctg_photo_email_challenges
    (email_digest, visitor_digest, token_digest)
  VALUES (p_email_digest,p_visitor_digest,p_token_digest)
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$fn$;

CREATE OR REPLACE FUNCTION public.ctg_photo_email_consume(
  p_token_digest text, p_session_digest text
) RETURNS boolean
LANGUAGE plpgsql SECURITY INVOKER SET search_path = ''
AS $fn$
DECLARE v_email_digest text;
BEGIN
  IF p_token_digest IS NULL OR p_token_digest !~ '^[a-f0-9]{64}$'
    OR p_session_digest IS NULL OR p_session_digest !~ '^[a-f0-9]{64}$'
  THEN RETURN false; END IF;

  UPDATE public.ctg_photo_email_challenges
  SET used_at = now()
  WHERE token_digest = p_token_digest
    AND used_at IS NULL AND expires_at > now()
  RETURNING email_digest INTO v_email_digest;
  IF v_email_digest IS NULL THEN RETURN false; END IF;

  INSERT INTO public.ctg_photo_email_sessions(session_digest,email_digest)
  VALUES (p_session_digest,v_email_digest);
  RETURN true;
END;
$fn$;

REVOKE ALL ON FUNCTION public.ctg_photo_email_issue(text,text,text)
  FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.ctg_photo_email_consume(text,text)
  FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.ctg_photo_email_issue(text,text,text) TO service_role;
GRANT EXECUTE ON FUNCTION public.ctg_photo_email_consume(text,text) TO service_role;
COMMIT;

-- Separate legal-retention review required. Once complete, a scheduled
-- service-only cleanup should remove old expired challenges/sessions.
-- Never expose the challenge or session tables through client-side keys.
