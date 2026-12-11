-- CTG private photo verification regression: run ONLY on development contributor
-- project wkgyajmdxygnbfwxdgrz. Everything is rolled back; no email is sent.
BEGIN;
DO $test$
DECLARE
  v_id uuid;
  v_retry uuid;
  v_ok boolean;
  v_replay boolean;
BEGIN
  SELECT public.ctg_photo_email_issue(repeat('a',64),repeat('b',64),repeat('c',64)) INTO v_id;
  IF v_id IS NULL THEN RAISE EXCEPTION 'initial challenge blocked'; END IF;
  SELECT public.ctg_photo_email_issue(repeat('a',64),repeat('b',64),repeat('d',64)) INTO v_retry;
  IF v_retry IS NOT NULL THEN RAISE EXCEPTION 'rate limit did not block repeated address'; END IF;

  SELECT public.ctg_photo_email_consume(repeat('c',64),repeat('e',64)) INTO v_ok;
  IF v_ok IS DISTINCT FROM true THEN RAISE EXCEPTION 'valid challenge failed'; END IF;
  SELECT public.ctg_photo_email_consume(repeat('c',64),repeat('f',64)) INTO v_replay;
  IF v_replay IS DISTINCT FROM false THEN RAISE EXCEPTION 'verification token replay accepted'; END IF;

  INSERT INTO public.ctg_photo_email_challenges
    (email_digest,visitor_digest,token_digest,issued_at,expires_at)
  VALUES (repeat('1',64),repeat('2',64),repeat('3',64),
    now()-interval '1 hour',now()-interval '40 minutes');
  SELECT public.ctg_photo_email_consume(repeat('3',64),repeat('4',64)) INTO v_replay;
  IF v_replay IS DISTINCT FROM false THEN RAISE EXCEPTION 'expired challenge accepted'; END IF;

  IF has_table_privilege('anon','public.ctg_photo_email_challenges','SELECT')
    OR has_table_privilege('authenticated','public.ctg_photo_email_sessions','INSERT')
    OR has_function_privilege('anon','public.ctg_photo_email_issue(text,text,text)','EXECUTE')
    OR has_function_privilege('authenticated','public.ctg_photo_email_consume(text,text)','EXECUTE')
  THEN RAISE EXCEPTION 'unprivileged client can access verification data'; END IF;
END;
$test$;
ROLLBACK;

-- After rollback, challenge/session counts should remain unchanged.
-- Also test via server (with mocked Resend) before ever enabling the live flag:
--   node --test scripts/test-photo-email.cjs
-- Feature default: CTG_PHOTO_EMAIL_VERIFICATION_ENABLED is unset.
