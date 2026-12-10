-- Run in the same rollback-only transaction as photo-first-look-staging.sql.
DO $test$
DECLARE
  photo uuid;
  submission uuid;
  reviewer uuid := gen_random_uuid();
  session_hash text := encode(sha256(convert_to(gen_random_uuid()::text,'UTF8')),'hex');
  digest text := repeat('a',64);
  original text;
  preview text;
  action text;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.ctg_photo_launch_settings WHERE id=1 AND paused) THEN
    RAISE EXCEPTION 'Public intake must be paused';
  END IF;
  IF has_table_privilege('authenticated','public.ctg_photo_first_look_pending','SELECT')
    OR has_function_privilege('anon','public.ctg_photo_first_look_decide(uuid,uuid,text)','EXECUTE')
  THEN RAISE EXCEPTION 'Browser roles can bypass first look'; END IF;

  INSERT INTO public.ctg_photo_email_sessions(session_digest,email_digest)
    VALUES(session_hash,session_hash);
  FOREACH action IN ARRAY ARRAY['clear','reject','hold'] LOOP
    photo := gen_random_uuid();
    submission := gen_random_uuid();
    original := 'quarantine/'||submission||'/'||photo||'.png';
    preview := 'safe/'||photo||'/fixture.webp';

    INSERT INTO public.ctg_photo_upload_reservations
      (photo_id,submission_id,session_digest,email_digest,visitor_digest,
       original_filename,school_name,caption,object_path,declared_mime,declared_bytes,
       consent,state,received_sha256)
    VALUES(photo,submission,session_hash,session_hash,session_hash,
      'fixture.png','Fixture','Synthetic test',original,'image/png',256,'{}','stored',digest);
    INSERT INTO public.ctg_photo_submissions
      (photo_id,object_path,reported_mime_type,reported_size_bytes,screening_state)
    VALUES(photo,original,'image/png',256,'awaiting_scan');
    INSERT INTO public.ctg_photo_license_acceptances
      (photo_id,license_version,license_text_snapshot,license_text_sha256,photo_sha256,
       photographer_name,photographer_credit,credit_preference,rights_declaration,
       written_authorization_confirmed,website_editorial,official_social_media,
       identifiable_people,identifiable_children,consent_attested,accepted_at)
    SELECT photo,version,full_text,text_sha256,digest,'Fixture','Fixture','named',
           'creator',false,true,true,false,false,true,now()
    FROM public.ctg_photo_license_versions WHERE version='ctg-photo-license-v3';
    INSERT INTO storage.objects(bucket_id,name) VALUES ('ctg-fan-photo-safe-previews',preview);
    INSERT INTO public.ctg_photo_first_look_candidates(photo_id,original_sha256,preview_sha256,preview_path)
      VALUES(photo,digest,digest,preview);
    IF EXISTS (SELECT 1 FROM public.ctg_photo_first_look_pending WHERE photo_id=photo) THEN
      RAISE EXCEPTION 'Candidate appeared before malware receipt';
    END IF;
    INSERT INTO public.ctg_photo_technical_malware_receipts
      (photo_id,original_sha256,verdict,engine_version,signature_database_version,signatures_published_at)
    VALUES(photo,digest,'clean','1.5.5',1,now());
    IF NOT EXISTS (SELECT 1 FROM public.ctg_photo_first_look_pending WHERE photo_id=photo) OR
       EXISTS (SELECT 1 FROM public.ctg_photo_founder_ready WHERE photo_id=photo) THEN
      RAISE EXCEPTION 'Incorrect queue before first look';
    END IF;
    IF NOT public.ctg_photo_first_look_decide(photo,reviewer,action)
      OR NOT public.ctg_photo_first_look_decide(photo,reviewer,action) THEN
      RAISE EXCEPTION 'Decision or replay failed for %',action;
    END IF;
    IF EXISTS (SELECT 1 FROM public.ctg_photo_first_look_pending WHERE photo_id=photo) THEN
      RAISE EXCEPTION 'Decided photo remained in first-look queue';
    END IF;
    IF (EXISTS (SELECT 1 FROM public.ctg_photo_founder_ready WHERE photo_id=photo))
      IS DISTINCT FROM (action='clear') THEN
      RAISE EXCEPTION 'Incorrect editorial clearance for %',action;
    END IF;
    IF action IN ('clear','hold') THEN
      IF NOT public.ctg_photo_first_look_decide(photo,reviewer,'hold') THEN
        RAISE EXCEPTION 'Hold operation failed for %',action;
      END IF;
      IF NOT EXISTS (SELECT 1 FROM public.ctg_photo_safety_holds WHERE photo_id=photo) OR
         EXISTS (SELECT 1 FROM public.ctg_photo_founder_ready WHERE photo_id=photo) THEN
        RAISE EXCEPTION 'Safety hold failed for %',action;
      END IF;
    END IF;
  END LOOP;
END;
$test$;
