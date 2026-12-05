-- CTG photo intake: read-only launch-gate audit.
-- Run ONLY against contributor-only Supabase; never CTG content database.
-- A passed schema audit does NOT mean the scanning services or uploads are live.
with checks as (
  select 'Quarantine bucket is private and size-limited' as check_name,
    exists(select 1 from storage.buckets
      where id='ctg-fan-photo-quarantine' and public=false
      and file_size_limit<=10485760
      and allowed_mime_types @> array['image/jpeg','image/png','image/webp']) as passed
  union all select 'Sanitized previews bucket private',
    exists(select 1 from storage.buckets
      where id='ctg-fan-photo-safe-previews' and public=false
      and file_size_limit<=2097152)
  union all select 'All new photo tables use RLS',
    (select count(*)=5 and bool_and(rowsecurity)
     from pg_tables where schemaname='public'
       and tablename in ('ctg_photo_license_versions',
         'ctg_photo_license_acceptances','ctg_photo_submissions',
         'ctg_photo_screening_evidence','ctg_photo_rights_withdrawals'))
  union all select 'Browser roles denied photo license evidence',
    not has_table_privilege('anon','public.ctg_photo_license_acceptances','SELECT')
    and not has_table_privilege('authenticated','public.ctg_photo_license_acceptances','INSERT')
  union all select 'Browser roles denied scan evidence',
    not has_table_privilege('anon','public.ctg_photo_screening_evidence','SELECT')
    and not has_table_privilege('authenticated','public.ctg_photo_screening_evidence','INSERT')
  union all select 'Founder photo preview RPC is privileged-only',
    not has_function_privilege('anon','public.ctg_pilot_safe_photo_preview(uuid)','EXECUTE')
    and not has_function_privilege('authenticated','public.ctg_pilot_safe_photo_preview(uuid)','EXECUTE')
    and has_function_privilege('service_role','public.ctg_pilot_safe_photo_preview(uuid)','EXECUTE')
  union all select 'Worker photo promotion RPC is service-role only',
    has_function_privilege('service_role','public.ctg_pilot_promote_scanned_photo(uuid,text,text,text,text,timestamptz)','EXECUTE')
    and not has_function_privilege('anon','public.ctg_pilot_promote_scanned_photo(uuid,text,text,text,text,timestamptz)','EXECUTE')
    and not has_function_privilege('authenticated','public.ctg_pilot_promote_scanned_photo(uuid,text,text,text,text,timestamptz)','EXECUTE')
  union all select 'Worker photo promotion RPC uses caller permissions',
    (select not prosecdef from pg_proc
      where oid='public.ctg_pilot_promote_scanned_photo(uuid,text,text,text,text,timestamptz)'::regprocedure)
  union all select 'Founder preview RPC does not bypass RLS',
    (select not prosecdef from pg_proc
     where oid='public.ctg_pilot_safe_photo_preview(uuid)'::regprocedure)
  union all select 'No normal user can read safe-photo cards',
    not has_table_privilege('anon','ctg_contributions.safe_photo_review_cards','SELECT')
    and not has_table_privilege('authenticated','ctg_contributions.safe_photo_review_cards','SELECT')
  union all select 'Rights withdrawal suppresses review cards',
    position('ctg_photo_rights_withdrawals' in
      pg_get_viewdef('ctg_contributions.safe_photo_review_cards'::regclass)) > 0
  union all select 'Existing editorial clean gate installed',
    exists(select 1 from pg_trigger where tgrelid='ctg_contributions.submission_assets'::regclass
      and tgname='ctg_guard_clean_photo_asset' and tgenabled='O')
  union all select 'Existing editorial approval gate installed',
    exists(select 1 from pg_trigger where tgrelid='ctg_contributions.contributor_submissions'::regclass
      and tgname='ctg_guard_photo_editorial_approval' and tgenabled='O')
  union all select 'Per-image license version stored',
    exists(select 1 from public.ctg_photo_license_versions
      where version='ctg-photo-license-v2'
      and text_sha256 ~ '^[a-f0-9]{64}$')
  union all select 'No uploaded photos accepted in pilot',
    (select count(*)=0 from public.ctg_photo_submissions)
)
select check_name,passed from checks order by check_name;
