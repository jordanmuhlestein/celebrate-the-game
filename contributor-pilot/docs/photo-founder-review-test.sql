-- Developer regression for founder-only cleared photo review.
-- Run ONLY against isolated contributor project wkgyajmdxygnbfwxdgrz.
-- Everything is rolled back. No real or sample image bytes are stored.
BEGIN;
DO $test$
DECLARE
  v_id uuid := gen_random_uuid();
  v_submission uuid := gen_random_uuid();
  v_path text;
  v_version public.ctg_photo_license_versions%rowtype;
  v_allowed boolean;
BEGIN
  v_path := 'quarantine/'||v_submission::text||'/'||v_id::text||'.jpg';
  SELECT * INTO v_version FROM public.ctg_photo_license_versions
   WHERE version='ctg-photo-license-v3';
  IF NOT FOUND THEN RAISE EXCEPTION 'License v3 missing'; END IF;

  -- A malicious or incomplete intake may contain plausible photo metadata
  -- and a complete license record. None of that proves content was screened.
  INSERT INTO public.ctg_photo_upload_reservations (
    photo_id,submission_id,session_digest,email_digest,visitor_digest,
    original_filename,school_name,caption,object_path,
    declared_mime,declared_bytes,consent,state,received_sha256
  ) VALUES (
    v_id,v_submission,repeat('a',64),repeat('b',64),repeat('c',64),
    'untrusted.jpg','Test School','Stadium on game day',v_path,
    'image/jpeg',2400,
    jsonb_build_object('photoId',v_id::text,'permissionVersion','ctg-photo-license-v3'),
    'stored',repeat('f',64)
  );
  INSERT INTO public.ctg_photo_submissions (
    photo_id,object_path,original_filename,reported_mime_type,
    reported_size_bytes,verified_sha256,screening_state
  ) VALUES (
    v_id,v_path,'untrusted.jpg','image/jpeg',2400,repeat('f',64),'awaiting_scan'
  );
  INSERT INTO public.ctg_photo_license_acceptances (
    photo_id,license_version,license_text_snapshot,license_text_sha256,
    photo_sha256,photographer_name,photographer_credit,credit_preference,
    rights_declaration,written_authorization_confirmed,website_editorial,
    official_social_media,identifiable_people,identifiable_children,consent_attested
  ) VALUES (
    v_id,'ctg-photo-license-v3',v_version.full_text,v_version.text_sha256,
    repeat('f',64),'Test Photographer','Test Photographer','named',
    'creator',false,true,true,false,false,true
  );

  IF EXISTS(SELECT 1 FROM public.ctg_photo_founder_ready WHERE photo_id=v_id) THEN
    RAISE EXCEPTION 'Unsigned uncleared original became visible to founder';
  END IF;
  SELECT public.ctg_photo_editorial_decide(
    v_id,gen_random_uuid(),'approve_library','test'
  ) INTO v_allowed;
  IF v_allowed IS DISTINCT FROM false THEN
    RAISE EXCEPTION 'Unsafe photo entered editorial library';
  END IF;
  IF EXISTS(
    SELECT 1 FROM public.ctg_photo_editorial_decisions WHERE photo_id=v_id
  ) THEN RAISE EXCEPTION 'A rejected review attempt was recorded'; END IF;
  IF has_table_privilege('anon','public.ctg_photo_founder_clearances','INSERT')
     OR has_table_privilege('authenticated','public.ctg_photo_founder_ready','SELECT')
     OR has_table_privilege('anon','public.ctg_photo_editorial_decisions','SELECT')
     OR has_function_privilege('authenticated',
       'public.ctg_photo_editorial_decide(uuid,uuid,text,text)','EXECUTE')
  THEN RAISE EXCEPTION 'Public permissions exposed'; END IF;
  IF EXISTS (
   SELECT 1 FROM storage.buckets
   WHERE id='ctg-fan-photo-safe-previews' AND public=true
  ) THEN RAISE EXCEPTION 'Cleared private preview bucket is public'; END IF;
END;$test$;
ROLLBACK;

-- The absence of a qualified worker and safety clearances is deliberate.
-- It is not acceptable to write synthetic "passed" receipts in production.
