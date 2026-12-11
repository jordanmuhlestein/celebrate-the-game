-- Transaction-only, no user images and NO persistent test withdrawals.
BEGIN;
DO $test$
DECLARE
  v_photo uuid:=gen_random_uuid();
  v_submission uuid:=gen_random_uuid();
  v_founder uuid:=gen_random_uuid();
  v_ok boolean;
  v_i integer;
  v_rejected boolean:=false;
BEGIN
  INSERT INTO public.ctg_photo_email_sessions(session_digest,email_digest)
  VALUES(repeat('a',64),repeat('b',64)),(repeat('c',64),repeat('d',64));
  INSERT INTO public.ctg_photo_upload_reservations
    (photo_id,submission_id,session_digest,email_digest,visitor_digest,
     original_filename,school_name,caption,object_path,
     declared_mime,declared_bytes,consent,state,received_sha256)
  VALUES(v_photo,v_submission,repeat('a',64),repeat('b',64),
    repeat('e',64),'game.jpg','Test School','Test game-day scene',
    'quarantine/'||v_submission::text||'/'||v_photo::text||'.jpg',
    'image/jpeg',400,'{}'::jsonb,'stored',repeat('f',64));
  INSERT INTO public.ctg_photo_submissions
    (photo_id,object_path,reported_mime_type,reported_size_bytes,screening_state)
  VALUES(v_photo,
    'quarantine/'||v_submission::text||'/'||v_photo::text||'.jpg',
    'image/jpeg',400,'awaiting_scan');

  -- A real but different verified email cannot withdraw a known photo UUID.
  SELECT public.ctg_photo_verified_withdraw(v_photo,repeat('c',64),'Please remove')
  INTO v_ok;
  IF v_ok IS DISTINCT FROM false THEN
    RAISE EXCEPTION 'Another verified email withdrew the photograph'; END IF;
  IF EXISTS(SELECT 1 FROM public.ctg_photo_rights_withdrawals
    WHERE photo_id=v_photo)
  THEN RAISE EXCEPTION 'Unverified withdrawal created a record'; END IF;

  SELECT public.ctg_photo_verified_withdraw(v_photo,repeat('a',64),'Please stop using')
  INTO v_ok;
  IF v_ok IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'Owner-matched withdrawal failed'; END IF;
  IF (SELECT screening_state FROM public.ctg_photo_submissions
      WHERE photo_id=v_photo) <> 'quarantined'
  THEN RAISE EXCEPTION 'Withdrawn photo did not leave review eligibility'; END IF;
  IF (SELECT count(*) FROM public.ctg_photo_rights_withdrawals
      WHERE photo_id=v_photo AND source='photographer_request') <> 1
  THEN RAISE EXCEPTION 'Verified withdrawal audit record missing'; END IF;
  IF (SELECT count(*) FROM public.ctg_photo_retraction_tasks
      WHERE photo_id=v_photo AND status='needs_ctg_audit') <> 2
  THEN RAISE EXCEPTION 'Website/social retraction audits missing'; END IF;

  SELECT public.ctg_photo_verified_withdraw(v_photo,repeat('a',64),'Again')
  INTO v_ok;
  IF v_ok IS DISTINCT FROM false THEN
    RAISE EXCEPTION 'Duplicate withdrawal accepted'; END IF;

  SELECT public.ctg_photo_record_retraction_review(
    v_photo,v_founder,'ctg_website','not_published','No CTG website usage'
  ) INTO v_ok;
  IF v_ok IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'Founder could not audit CTG website use'; END IF;
  SELECT public.ctg_photo_record_retraction_review(
    v_photo,v_founder,'ctg_official_social',
    'removed_from_ctg_owned_channel','Removed from owned CTG post'
  ) INTO v_ok;
  IF v_ok IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'Founder could not record CTG-owned social removal'; END IF;
  IF (SELECT count(*) FROM public.ctg_photo_retraction_events
      WHERE photo_id=v_photo) <> 2
  THEN RAISE EXCEPTION 'Founder retraction events missing'; END IF;
  SELECT public.ctg_photo_record_retraction_review(
    v_photo,v_founder,'ctg_website','not_published','Again'
  ) INTO v_ok;
  IF v_ok IS DISTINCT FROM false THEN
    RAISE EXCEPTION 'Double resolution was accepted'; END IF;

  BEGIN
    DELETE FROM public.ctg_photo_rights_withdrawals WHERE photo_id=v_photo;
  EXCEPTION WHEN OTHERS THEN
    v_rejected:=true;
  END;
  IF NOT v_rejected THEN
    RAISE EXCEPTION 'A rights withdrawal could be deleted'; END IF;
  IF NOT EXISTS(SELECT 1 FROM public.ctg_photo_rights_withdrawals
     WHERE photo_id=v_photo)
  THEN RAISE EXCEPTION 'Withdrawal record disappeared'; END IF;

  IF has_function_privilege('anon',
      'public.ctg_photo_verified_withdraw(uuid,text,text)','EXECUTE')
    OR has_function_privilege('authenticated',
      'public.ctg_photo_verified_withdraw(uuid,text,text)','EXECUTE')
    OR has_table_privilege('anon','public.ctg_photo_retraction_tasks','SELECT')
    OR has_table_privilege('authenticated',
      'public.ctg_photo_retraction_tasks','UPDATE')
    OR has_function_privilege('anon',
      'public.ctg_photo_record_retraction_review(uuid,uuid,text,text,text)','EXECUTE')
  THEN RAISE EXCEPTION 'Public browser roles have retraction or withdrawal access'; END IF;

  -- Even a valid email verification cannot make unlimited guessed requests.
  FOR v_i IN 1..9 LOOP
    SELECT public.ctg_photo_verified_withdraw(
      gen_random_uuid(),repeat('c',64),''
    ) INTO v_ok;
    IF v_ok IS DISTINCT FROM false THEN
      RAISE EXCEPTION 'Unknown photo ID accepted'; END IF;
  END LOOP;
  IF NOT EXISTS(SELECT 1 FROM public.ctg_photo_withdrawal_rate_windows
       WHERE email_digest=repeat('d',64) AND attempt_count=10)
  THEN RAISE EXCEPTION 'Invalid request attempts were not rate limited'; END IF;
  IF EXISTS(SELECT 1 FROM public.ctg_photo_founder_ready WHERE photo_id=v_photo)
  THEN RAISE EXCEPTION 'Withdrawn photo remained eligible'; END IF;
END;$test$;
ROLLBACK;
