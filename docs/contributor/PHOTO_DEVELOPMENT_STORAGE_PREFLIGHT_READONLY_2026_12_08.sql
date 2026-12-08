-- CTG photo development Storage safety preflight. READ ONLY.
-- Execute ONLY against the contributor development project:
-- wkgyajmdxygnbfwxdgrz (NEVER against live production).
-- A PASS means the dev Storage rehearsal can be safely considered.
-- It NEVER means public photo launch or content-safety screening is ready.
WITH checks(name, passed, explanation) AS (
  SELECT 'Controlled launch is paused',
   EXISTS(SELECT 1 FROM public.ctg_photo_launch_settings
     WHERE id=1 AND mode='controlled' AND paused=true
       AND weekly_limit=3 AND max_per_submission=3),
   'Staging photo launch is controlled, three per week, and paused'
  UNION ALL
  SELECT 'Private quarantine bucket',
    EXISTS(SELECT 1 FROM storage.buckets
      WHERE id='ctg-fan-photo-quarantine' AND public=false
        AND file_size_limit=10485760 AND 'image/png'=ANY(allowed_mime_types)),
    'Quarantine is nonpublic, <=10 MiB, and permits test PNG files'
  UNION ALL
  SELECT 'Private sanitized preview bucket',
    EXISTS(SELECT 1 FROM storage.buckets
      WHERE id='ctg-fan-photo-safe-previews' AND public=false
        AND file_size_limit=2097152),
    'Founders cannot accidentally receive public preview bucket URLs'
  UNION ALL
  SELECT 'No public Storage policies',
    NOT EXISTS(SELECT 1 FROM pg_policies
      WHERE schemaname='storage' AND tablename='objects'
        AND ('PUBLIC'=ANY(roles) OR 'anon'=ANY(roles)
          OR 'authenticated'=ANY(roles))),
    'Neither anonymous nor logged-in visitors can write/read raw photo objects via RLS'
  UNION ALL
  SELECT 'No photo records in development',
    NOT EXISTS(SELECT 1 FROM public.ctg_photo_submissions)
      AND NOT EXISTS(SELECT 1 FROM public.ctg_photo_founder_clearances)
      AND NOT EXISTS(SELECT 1 FROM public.ctg_photo_technical_malware_receipts),
    'No actual photo submissions, technical-scan or founder-safety receipts'
  UNION ALL
  SELECT 'No stored photo objects in development',
    NOT EXISTS(SELECT 1 FROM storage.objects
      WHERE bucket_id IN ('ctg-fan-photo-quarantine',
                          'ctg-fan-photo-safe-previews')),
    'No preexisting raw or safe-preview objects before a synthetic rehearsal'
  UNION ALL
  SELECT 'No founder-visible photos',
    NOT EXISTS(SELECT 1 FROM public.ctg_photo_founder_ready),
    'Private founder queue remains empty'
  UNION ALL
  SELECT 'Founder review view is invoker protected',
    EXISTS(SELECT 1 FROM pg_class
      WHERE oid='public.ctg_photo_founder_ready'::regclass
        AND 'security_invoker=true'=ANY(reloptions)
        AND 'security_barrier=true'=ANY(reloptions)),
    'Current view applies caller permissions and row security'
  UNION ALL
  SELECT 'Rights and safety holds are enforced',
    pg_get_viewdef('public.ctg_photo_founder_ready'::regclass,true)
      ILIKE '%ctg_photo_rights_withdrawals%'
    AND pg_get_viewdef('public.ctg_photo_founder_ready'::regclass,true)
      ILIKE '%ctg_photo_safety_holds%'
    AND pg_get_viewdef('public.ctg_photo_founder_ready'::regclass,true)
      ILIKE '%ctg_photo_technical_malware_receipts%',
    'Founder view excludes withdrawn and held images; malware receipt required'
  UNION ALL
  SELECT 'Service-only malware receipt writer',
    NOT has_function_privilege('anon',
     'public.ctg_photo_record_technical_malware(uuid,text,text,text,integer,timestamptz)',
     'EXECUTE')
    AND NOT has_function_privilege('authenticated',
     'public.ctg_photo_record_technical_malware(uuid,text,text,text,integer,timestamptz)',
     'EXECUTE'),
    'Browser roles cannot create technical scan receipts'
)
SELECT name,passed,explanation FROM checks ORDER BY name;
