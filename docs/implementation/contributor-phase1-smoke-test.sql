-- CTG contributor phase 1: transactional smoke test for ISOLATED DEV ONLY.
-- Prerequisite: the phase-1 schema draft has been reviewed and applied to
-- a separate development database. All synthetic writes are rolled back.
begin;
do $ctg_test$
declare
  sid uuid;
  pid uuid;
  aid uuid;
  reviewer uuid := gen_random_uuid();
  blocked boolean;
begin
  if has_schema_privilege('anon', 'ctg_contributions', 'USAGE') then
    raise exception 'SECURITY FAILURE: anonymous role has schema access';
  end if;
  if has_schema_privilege('authenticated', 'ctg_contributions', 'USAGE') then
    raise exception 'SECURITY FAILURE: authenticated role has schema access';
  end if;
  if exists (select 1 from storage.buckets where id = 'ctg-contributions-quarantine' and public) then
    raise exception 'SECURITY FAILURE: quarantine bucket is public';
  end if;

  insert into ctg_contributions.contributor_submissions
    (kind, school_name, title, description)
  values ('story', 'Synthetic University', 'Synthetic campus tradition',
    'Synthetic smoke-test data, not for publication.')
  returning id into sid;

  blocked := false;
  begin
    update ctg_contributions.contributor_submissions
      set status = 'published' where id = sid;
  exception when raise_exception then blocked := true;
  end;
  if not blocked then
    raise exception 'SECURITY FAILURE: publication without editorial review succeeded';
  end if;

  insert into ctg_contributions.submission_events
    (submission_id, event_type) values (sid, 'smoke_test_event');

  blocked := false;
  begin
    update ctg_contributions.submission_events
      set event_type = 'tampered' where submission_id = sid;
  exception when check_violation then blocked := true;
  end;
  if not blocked then
    raise exception 'SECURITY FAILURE: event audit record was editable';
  end if;

  insert into ctg_contributions.editorial_reviews
    (submission_id, review_type, decision, reviewer_user_id)
  values (sid, 'editorial', 'approve', reviewer);
  update ctg_contributions.contributor_submissions
    set status = 'published' where id = sid;
  if not exists (
    select 1 from ctg_contributions.contributor_submissions
      where id = sid and status = 'published' and published_at is not null
  ) then
    raise exception 'Human-reviewed story publication failed';
  end if;

  insert into ctg_contributions.contributor_submissions
    (kind, school_name, title, description)
  values ('photo', 'Synthetic University', 'Synthetic sample photo',
    'Not an actual image. This is fake rights metadata.')
  returning id into pid;
  insert into ctg_contributions.submission_assets
    (submission_id, object_path, original_filename, mime_type, byte_size, sha256)
  values (pid, 'quarantine/' || pid::text || '/sample.jpg',
    'sample.jpg','image/jpeg',15000, repeat('a',64))
  returning id into aid;

  insert into ctg_contributions.editorial_reviews
    (submission_id, review_type, decision, reviewer_user_id)
  values (pid,'editorial','approve',reviewer);

  blocked := false;
  begin
    update ctg_contributions.contributor_submissions
      set status = 'published' where id = pid;
  exception when raise_exception then blocked := true;
  end;
  if not blocked then
    raise exception 'SECURITY FAILURE: unlicensed and unscanned photo published';
  end if;

  update ctg_contributions.submission_assets
    set scan_status='clean', scanned_at=now() where id=aid;
  insert into ctg_contributions.photo_permissions
    (asset_id, agreement_version, rights_holder,
     affirms_legal_age_and_authority, website_license_granted,
     promotional_license_granted, public_credit_preference,
     consent_text_snapshot, contributor_attestation)
  values (aid, 'DRAFT-NOT-ACTUAL-CONSENT', 'Synthetic Rights Holder',
    true,true,false,'none',
    'Synthetic license text for transactional test only',
    'Synthetic affirmative rights attestation');

  blocked := false;
  begin
    update ctg_contributions.contributor_submissions
      set status = 'published' where id = pid;
  exception when raise_exception then blocked := true;
  end;
  if not blocked then
    raise exception 'SECURITY FAILURE: rights-unreviewed photo published';
  end if;

  insert into ctg_contributions.editorial_reviews
    (submission_id, asset_id, review_type, decision, reviewer_user_id)
  values (pid, aid,'photo_rights','rights_approved',reviewer);
  update ctg_contributions.contributor_submissions
    set status = 'published' where id = pid;
  if not exists (
    select 1 from ctg_contributions.contributor_submissions
      where id=pid and published_at is not null
  ) then
    raise exception 'Reviewed photo publication failed';
  end if;

  -- A revoked license requires withdrawing or de-publishing the image.
  insert into ctg_contributions.submission_events
    (submission_id, event_type, event_detail)
  values (pid,'photo_license_revoked',jsonb_build_object('asset_id',aid::text));
  update ctg_contributions.contributor_submissions
    set status = 'research' where id = pid;
  blocked := false;
  begin
    update ctg_contributions.contributor_submissions
      set status = 'published' where id = pid;
  exception when raise_exception then blocked := true;
  end;
  if not blocked then
    raise exception 'SECURITY FAILURE: revoked photo was republished';
  end if;
end;
$ctg_test$;
rollback;
