-- Offline transactional regression for dev contributor Supabase
-- wkgyajmdxygnbfwxdgrz ONLY. All generated data is rolled back.
BEGIN;
UPDATE public.ctg_photo_launch_settings
 SET mode='controlled',paused=false,updated_by='transactional-upload-test'
 WHERE id=1;
INSERT INTO public.ctg_photo_email_sessions(session_digest,email_digest)
 VALUES (repeat('a',64),repeat('b',64));

DO $test$
DECLARE
  v_photo uuid;
  v_submission uuid;
  v_consent jsonb;
  v_response jsonb;
  v_hash text;
  v_done boolean;
  v_i integer;
BEGIN
 SELECT text_sha256 INTO v_hash FROM public.ctg_photo_license_versions
   WHERE version='ctg-photo-license-v3';
 IF v_hash IS NULL THEN RAISE EXCEPTION 'v3 license archive missing'; END IF;
 FOR v_i IN 1..5 LOOP
   v_photo:=gen_random_uuid();
   v_submission:=gen_random_uuid();
   v_consent:=jsonb_build_object(
     'photoId',v_photo::text,'permissionVersion','ctg-photo-license-v3',
     'photographerName','Test Rights Holder',
     'photographerCredit','Test Rights Holder','creditPreference','named',
     'rightsDeclaration','creator','writtenAuthorizationConfirmed',false,
     'websiteEditorial',true,'officialSocialMedia',true,
     'identifiablePeople',false,'identifiableChildren',false,
     'consentAttested',true
   );
   SELECT public.ctg_photo_reserve_upload(
      v_photo,v_submission,repeat('a',64),repeat('c',64),
      'image/jpeg',3000,'stadium.jpg','BYU',
      'Tradition on campus',v_consent
    ) INTO v_response;
   -- The first reservation is aborted below and releases its weekly slot.
   IF v_i<=4 AND v_response->>'allowed' IS DISTINCT FROM 'true' THEN
     RAISE EXCEPTION 'Controlled photo reservation % incorrectly denied: %',
       v_i,v_response;
   END IF;
   IF v_i=5 AND v_response->>'reason' IS DISTINCT FROM 'weekly_limit' THEN
     RAISE EXCEPTION 'Weekly quota bypass: %',v_response;
   END IF;
   IF v_i=1 THEN
     -- No private object was uploaded: license and scan-queue records
     -- must remain absent even with a valid digest string.
     SELECT public.ctg_photo_complete_upload(
       v_photo,repeat('a',64),repeat('d',64),
       'image/jpeg',3000,v_hash) INTO v_done;
     IF v_done IS DISTINCT FROM false THEN
       RAISE EXCEPTION 'Photo finalized without private stored object';
     END IF;
     SELECT public.ctg_photo_abort_upload(v_photo,repeat('a',64)) INTO v_done;
     IF v_done IS DISTINCT FROM true THEN
       RAISE EXCEPTION 'Owned reservation could not be aborted';
     END IF;
     SELECT public.ctg_photo_complete_upload(
       v_photo,repeat('a',64),repeat('d',64),
       'image/jpeg',3000,v_hash) INTO v_done;
     IF v_done IS DISTINCT FROM false THEN
       RAISE EXCEPTION 'Aborted reservation accepted a late receipt';
     END IF;
   END IF;
 END LOOP;
 UPDATE public.ctg_photo_launch_settings SET mode='open',
   updated_by='transactional-upload-test' WHERE id=1;
 v_photo:=gen_random_uuid();
 v_consent:=jsonb_set(v_consent,'{photoId}',to_jsonb(v_photo::text));
 SELECT public.ctg_photo_reserve_upload(
    v_photo,gen_random_uuid(),repeat('a',64),repeat('c',64),
    'image/jpeg',3000,'stadium.jpg','BYU','Tradition on campus',v_consent
  ) INTO v_response;
 IF v_response->>'allowed'<>'true' THEN
    RAISE EXCEPTION 'Open mode must waive weekly quota: %',v_response;
 END IF;
 UPDATE public.ctg_photo_launch_settings SET paused=true,
   updated_by='transactional-upload-test' WHERE id=1;
 v_photo:=gen_random_uuid();
 v_consent:=jsonb_set(v_consent,'{photoId}',to_jsonb(v_photo::text));
 SELECT public.ctg_photo_reserve_upload(
    v_photo,gen_random_uuid(),repeat('a',64),repeat('c',64),
    'image/jpeg',3000,'stadium.jpg','BYU','Tradition on campus',v_consent
  ) INTO v_response;
 IF v_response->>'reason'<>'paused' THEN
   RAISE EXCEPTION 'Emergency pause did not block a signed upload grant: %',v_response;
 END IF;

 IF has_table_privilege('anon','public.ctg_photo_upload_reservations','SELECT')
   OR has_table_privilege('authenticated','public.ctg_photo_upload_reservations','INSERT')
   OR has_function_privilege('anon',
     'public.ctg_photo_reserve_upload(uuid,uuid,text,text,text,integer,text,text,text,jsonb)',
     'EXECUTE')
   OR has_function_privilege('authenticated',
     'public.ctg_photo_complete_upload(uuid,text,text,text,integer,text)',
     'EXECUTE')
 THEN RAISE EXCEPTION 'Untrusted role can access private photo intake'; END IF;
END;
$test$;
ROLLBACK;

-- No records, settings, or images from this test persist.
