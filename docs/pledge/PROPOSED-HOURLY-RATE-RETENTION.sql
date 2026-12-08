-- REVIEW ONLY; NEVER EXECUTE. Does NOT constitute authorization to add cron.
-- Dedicated operational review step after production pledge schema is approved.
-- The production project has pg_cron available but NOT INSTALLED as of 2026-12-08.
-- Evaluate any Supabase platform costs/permissions before enabling.
BEGIN;
DO $blocked$
BEGIN
  RAISE EXCEPTION
    'REVIEW ONLY: pledge rate-window retention schedule has NOT been approved';
END
$blocked$;

-- After separate explicit approval and a real hosted-staging trial, the
-- operator may provision the platform-supported Supabase Cron module:
CREATE EXTENSION IF NOT EXISTS pg_cron WITH SCHEMA pg_catalog;

-- Once each hour, erase HMAC-based hourly rate-limiter state older than 48h.
-- At this schedule, normal retained lifetime is approximately 48–49 hours.
-- No raw IPs are ever held in the underlying table.
-- The job runs as the authorized database role that scheduled it; do not
-- grant anon/authenticated access to the private pledge schema.
SELECT cron.schedule(
  'ctg-pledge-delete-expired-rate-windows',
  '5 * * * *',
  $job$
    DELETE FROM ctg_pledge.rate_windows
    WHERE window_start < now() - interval '48 hours';
  $job$
);

-- Audit after an approved staging install:
-- SELECT jobid, jobname, schedule, active FROM cron.job
--   WHERE jobname = 'ctg-pledge-delete-expired-rate-windows';
-- Inspect cron.job_run_details for successful executions and alert on failure.
-- On separate rollback approval:
-- SELECT cron.unschedule('ctg-pledge-delete-expired-rate-windows');
COMMIT;
