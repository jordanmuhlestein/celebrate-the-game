-- CTG contributor DEVELOPMENT project only.
-- Every synthetic row and hold created below is rolled back.
BEGIN;
DO $tests$
DECLARE
  v_photo uuid:=gen_random_uuid();
  v_founder uuid:=gen_random_uuid();
  v_ok boolean;
  v_state text;
  v_transition_rejected boolean:=false;
BEGIN
  INSERT INTO public.ctg_photo_submissions
    (photo_id,object_path,reported_mime_type,reported_size_bytes,
     screening_state)
  VALUES
    (v_photo,'quarantine/test/'||v_photo::text||'.png','image/png',256,
     'awaiting_scan');

  SELECT public.ctg_photo_place_safety_hold(
    v_photo,v_founder,'privacy_concern') INTO v_ok;
  IF v_ok IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'Private founder safety hold failed';
  END IF;
  SELECT screening_state INTO v_state FROM public.ctg_photo_submissions
    WHERE photo_id=v_photo;
  IF v_state<>'quarantined' THEN
    RAISE EXCEPTION 'Held image was not quarantined';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.ctg_photo_safety_holds
    WHERE photo_id=v_photo AND held_by=v_founder
      AND reason='privacy_concern'
  ) THEN RAISE EXCEPTION 'Founder hold audit record was not retained'; END IF;
  IF EXISTS(
    SELECT 1 FROM public.ctg_photo_rights_withdrawals
    WHERE photo_id=v_photo
  ) THEN RAISE EXCEPTION 'Precautionary hold falsely recorded a rights withdrawal'; END IF;

  SELECT public.ctg_photo_place_safety_hold(
    v_photo,v_founder,'privacy_concern') INTO v_ok;
  IF v_ok IS DISTINCT FROM false THEN
    RAISE EXCEPTION 'Duplicate safety hold unexpectedly succeeded'; END IF;
  IF (SELECT count(*) FROM public.ctg_photo_safety_holds
      WHERE photo_id=v_photo)<>1 THEN
    RAISE EXCEPTION 'Duplicate hold audit row was added'; END IF;

  SELECT public.ctg_photo_editorial_decide(
    v_photo,v_founder,'approve_library','') INTO v_ok;
  IF v_ok IS DISTINCT FROM false THEN
    RAISE EXCEPTION 'Founder could approve a held photograph'; END IF;
  IF EXISTS (SELECT 1 FROM public.ctg_photo_founder_ready
     WHERE photo_id=v_photo)
  THEN RAISE EXCEPTION 'Held photograph appeared in founder review'; END IF;

  -- Existing state machine must prevent a shortcut back into review.
  BEGIN
    UPDATE public.ctg_photo_submissions
    SET screening_state='safe_for_review'
    WHERE photo_id=v_photo;
  EXCEPTION WHEN OTHERS THEN
    v_transition_rejected:=true;
  END;
  IF NOT v_transition_rejected THEN
    RAISE EXCEPTION 'Held photo was illegally restored to review';
  END IF;
  IF (SELECT screening_state FROM public.ctg_photo_submissions
      WHERE photo_id=v_photo) <> 'quarantined' THEN
     RAISE EXCEPTION 'Unexpected hold state after rejected transition';
  END IF;

  SELECT public.ctg_photo_place_safety_hold(
    gen_random_uuid(),v_founder,'privacy_concern') INTO v_ok;
  IF v_ok IS DISTINCT FROM false THEN
    RAISE EXCEPTION 'Safety hold was recorded for an unknown photo'; END IF;
  SELECT public.ctg_photo_place_safety_hold(
    v_photo,v_founder,'release_hold') INTO v_ok;
  IF v_ok IS DISTINCT FROM false THEN
    RAISE EXCEPTION 'Invalid release command was accepted'; END IF;

  IF has_table_privilege('anon','public.ctg_photo_safety_holds','SELECT')
    OR has_table_privilege('authenticated','public.ctg_photo_safety_holds','INSERT')
    OR has_function_privilege('anon',
       'public.ctg_photo_place_safety_hold(uuid,uuid,text)','EXECUTE')
    OR has_function_privilege('authenticated',
       'public.ctg_photo_place_safety_hold(uuid,uuid,text)','EXECUTE')
  THEN RAISE EXCEPTION 'Photo safety hold accessible to browser roles'; END IF;
  IF NOT pg_get_viewdef('public.ctg_photo_founder_ready'::regclass,true)
    ILIKE '%ctg_photo_safety_holds%' THEN
    RAISE EXCEPTION 'Founder review view does not check safety holds';
  END IF;
END;
$tests$;
ROLLBACK;
