-- Development contributor database only. Every change is rolled back.
BEGIN;
DO $t$
DECLARE
  empty_id uuid:=gen_random_uuid();
  stored_id uuid:=gen_random_uuid();
  sub_id uuid:=gen_random_uuid();
  result_rows uuid[];
BEGIN
  INSERT INTO public.ctg_photo_upload_reservations
    (photo_id,submission_id,session_digest,email_digest,visitor_digest,
     original_filename,school_name,caption,object_path,declared_mime,
     declared_bytes,consent,state,created_at,expires_at)
  VALUES
    (empty_id,sub_id,repeat('a',64),repeat('b',64),repeat('c',64),
      'missing.jpg','Test School','A game-day test photo',
      'quarantine/'||sub_id::text||'/'||empty_id::text||'.jpg',
      'image/jpeg',500,'{}','reserved',
      now()-interval '9 hours',now()-interval '7 hours'),
    (stored_id,sub_id,repeat('d',64),repeat('e',64),repeat('f',64),
      'retained.jpg','Test School','A retained game-day test photo',
      'quarantine/'||sub_id::text||'/'||stored_id::text||'.jpg',
      'image/jpeg',500,'{}','stored',
      now()-interval '9 hours',now()-interval '7 hours');
  SELECT array_agg(photo_id) INTO result_rows
    FROM public.ctg_photo_prune_empty_upload_reservations(20,true);
  IF result_rows IS NULL OR NOT (empty_id=ANY(result_rows))
    OR stored_id=ANY(result_rows)
  THEN RAISE EXCEPTION 'Dry-run cleanup did not select only empty reservations'; END IF;
  IF NOT EXISTS(SELECT 1 FROM public.ctg_photo_upload_reservations
    WHERE photo_id=empty_id) THEN RAISE EXCEPTION 'Dry-run mutated the database'; END IF;
  SELECT array_agg(photo_id) INTO result_rows
    FROM public.ctg_photo_prune_empty_upload_reservations(20,false);
  IF result_rows IS NULL OR NOT (empty_id=ANY(result_rows))
    OR stored_id=ANY(result_rows)
  THEN RAISE EXCEPTION 'Cleanup did not restrict itself to empty reservations'; END IF;
  IF EXISTS(SELECT 1 FROM public.ctg_photo_upload_reservations
    WHERE photo_id=empty_id) OR NOT EXISTS(
      SELECT 1 FROM public.ctg_photo_upload_reservations WHERE photo_id=stored_id)
  THEN RAISE EXCEPTION 'Stored evidence was deleted or empty reservation preserved'; END IF;
  IF has_function_privilege('anon',
    'public.ctg_photo_prune_empty_upload_reservations(integer,boolean)','EXECUTE')
    OR has_function_privilege('authenticated',
    'public.ctg_photo_prune_empty_upload_reservations(integer,boolean)','EXECUTE')
  THEN RAISE EXCEPTION 'Untrusted client can prune photo records'; END IF;
END;$t$;
ROLLBACK;
