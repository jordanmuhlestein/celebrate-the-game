-- CTG contributor release readiness: READ-ONLY verification
-- Run against a proposed contributor-only Supabase project.
-- Never apply schemas to the existing live CTG content project.
-- Every check must be true before authorizing actual submissions.

with private_schema as (
  select n.oid as schema_oid
  from pg_namespace n
  where n.nspname = 'ctg_contributions'
),
table_security as (
  select count(*)::integer as table_count,
    count(*) filter (where c.relrowsecurity)::integer as rls_count,
    count(*) filter (
      where has_table_privilege('anon',c.oid,'SELECT, INSERT, UPDATE, DELETE')
         or has_table_privilege('authenticated',c.oid,'SELECT, INSERT, UPDATE, DELETE')
    )::integer as accidentally_exposed
  from pg_class c
  join pg_namespace n on n.oid=c.relnamespace
  where n.nspname='ctg_contributions' and c.relkind in ('r','p')
),
facade_security as (
  select count(*)::integer as function_count,
    count(*) filter (
      where not has_function_privilege('service_role',p.oid,'EXECUTE')
    )::integer as service_denied,
    count(*) filter (
      where has_function_privilege('anon',p.oid,'EXECUTE')
         or has_function_privilege('authenticated',p.oid,'EXECUTE')
    )::integer as browser_exposed
  from pg_proc p
  join pg_namespace n on n.oid=p.pronamespace
  where n.nspname='public' and p.proname in
    ('ctg_pilot_enqueue','ctg_pilot_get_status','ctg_pilot_editor_queue',
     'ctg_pilot_editor_decide','ctg_pilot_attach_photo')
),
storage_security as (
  select count(*)::integer as bucket_count,
    count(*) filter (where public)::integer as public_buckets
  from storage.buckets
  where id='ctg-contributions-quarantine'
),
guard_triggers as (
  select count(*)::integer as enabled_guards
  from pg_trigger t
  join pg_class c on c.oid=t.tgrelid
  join pg_namespace n on n.oid=c.relnamespace
  where n.nspname='ctg_contributions'
    and t.tgenabled='O'
    and not t.tgisinternal
    and t.tgname in
      ('ctg_intake_initial_status','ctg_publication_gate',
       'ctg_events_append_only','ctg_permissions_append_only',
       'ctg_reviews_append_only','ctg_review_asset_integrity')
),
checks as (
  select 'Private schema exists' as check_name,
    exists(select 1 from private_schema) as passed
  union all
  select 'Browser roles cannot use private schema',
    not has_schema_privilege('anon','ctg_contributions','USAGE')
    and not has_schema_privilege('authenticated','ctg_contributions','USAGE')
  union all
  select 'Six tables have RLS and no browser write/read privileges',
    (select table_count=6 and rls_count=6 and accidentally_exposed=0 from table_security)
  union all
  select 'Five RPC endpoints: server-only execute',
    (select function_count=5 and service_denied=0 and browser_exposed=0 from facade_security)
  union all
  select 'Private photo quarantine',
    (select bucket_count=1 and public_buckets=0 from storage_security)
  union all
  select 'Six data integrity and publication guards enabled',
    (select enabled_guards=6 from guard_triggers)
)
select check_name, passed from checks order by check_name;
