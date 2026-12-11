-- Celebrate The Game: photo screening lifecycle regression checks.
-- Run only against the isolated contributor development project.
-- These tests create then remove temporary metadata. No photographs are uploaded.
-- Use a privileged SQL connection; do not expose the functions to browser roles.

do $$
declare p uuid := gen_random_uuid();
        blocked boolean := false;
        attempt_count integer;
begin
  insert into public.ctg_photo_submissions
    (photo_id,object_path,reported_mime_type,reported_size_bytes)
  values (p,'quarantine/tests/'||p||'.jpg','image/jpeg',100);

  begin
    update public.ctg_photo_submissions
       set screening_state='safe_for_review',
           verified_sha256=repeat('a',64),
           safety_screened_at=now()
     where photo_id=p;
  exception when raise_exception then
    if position('Illegal photo screening state transition' in sqlerrm)>0 or
       position('Image cannot enter founder queue' in sqlerrm)>0
    then blocked:=true; else raise; end if;
  end;
  if not blocked then raise exception 'Unscanned image entered founder queue'; end if;

  update public.ctg_photo_submissions
     set screening_state='scanning' where photo_id=p;
  select scan_attempts into attempt_count
    from public.ctg_photo_submissions where photo_id=p;
  if attempt_count<>1 then raise exception 'Scan claim did not increment attempt count'; end if;

  update public.ctg_photo_submissions
     set screening_state='quarantined' where photo_id=p;
  blocked:=false;
  begin
    update public.ctg_photo_submissions
       set screening_state='scanning' where photo_id=p;
  exception when raise_exception then
    if position('Illegal photo screening state transition' in sqlerrm)>0
    then blocked:=true; else raise; end if;
  end;
  if not blocked then raise exception 'Quarantined image resurrected'; end if;

  delete from public.ctg_photo_submissions where photo_id=p;
end $$;

do $$
begin
  if has_function_privilege('anon',
       'public.ctg_quarantine_stalled_photo_scans(integer)','EXECUTE') or
     has_function_privilege('authenticated',
       'public.ctg_quarantine_stalled_photo_scans(integer)','EXECUTE') or
     not has_function_privilege('service_role',
       'public.ctg_quarantine_stalled_photo_scans(integer)','EXECUTE')
  then raise exception 'Stalled-scan maintenance privilege regression'; end if;
end $$;

-- This should return zero until genuine private pilot uploads have been authorized.
select count(*) as active_photo_records from public.ctg_photo_submissions;
