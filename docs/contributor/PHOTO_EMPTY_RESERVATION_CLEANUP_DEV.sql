-- Development contributor project ONLY: wkgyajmdxygnbfwxdgrz
-- Minimal, legally conservative cleanup for EMPTY expired upload reservations.
-- This NEVER deletes raw/processed images, retained evidence or incident holds.
BEGIN;
CREATE OR REPLACE FUNCTION public.ctg_photo_prune_empty_upload_reservations(
  p_limit integer DEFAULT 40,
  p_dry_run boolean DEFAULT true
) RETURNS TABLE(photo_id uuid,action text)
LANGUAGE plpgsql SECURITY INVOKER SET search_path=''
AS $body$
BEGIN
  IF p_limit IS NULL OR p_limit<1 OR p_limit>100 OR p_dry_run IS NULL THEN
    RAISE EXCEPTION 'Invalid photo cleanup request';
  END IF;

  IF p_dry_run THEN
    RETURN QUERY
    SELECT r.photo_id,'eligible_empty'::text
    FROM public.ctg_photo_upload_reservations r
    WHERE r.state IN ('reserved','failed')
      AND r.expires_at < now()-interval '2 hours'
      AND NOT EXISTS(
        SELECT 1 FROM storage.objects o WHERE o.bucket_id='ctg-fan-photo-quarantine'
          AND o.name=r.object_path
      )
      AND NOT EXISTS(SELECT 1 FROM public.ctg_photo_submissions s
          WHERE s.photo_id=r.photo_id)
      AND NOT EXISTS(SELECT 1 FROM public.ctg_photo_license_acceptances l
          WHERE l.photo_id=r.photo_id)
      AND NOT EXISTS(SELECT 1 FROM public.ctg_photo_rights_withdrawals w
          WHERE w.photo_id=r.photo_id)
    ORDER BY r.created_at
    LIMIT p_limit;
    RETURN;
  END IF;

  -- Only empty, expired and unlinked reservations may be deleted.
  -- A pending or stored/quarantined image is NEVER deleted automatically.
  RETURN QUERY
  WITH eligible AS (
    SELECT r.photo_id
    FROM public.ctg_photo_upload_reservations r
    WHERE r.state IN ('reserved','failed')
      AND r.expires_at < now()-interval '2 hours'
      AND NOT EXISTS(
        SELECT 1 FROM storage.objects o WHERE o.bucket_id='ctg-fan-photo-quarantine'
          AND o.name=r.object_path
      )
      AND NOT EXISTS(SELECT 1 FROM public.ctg_photo_submissions s
          WHERE s.photo_id=r.photo_id)
      AND NOT EXISTS(SELECT 1 FROM public.ctg_photo_license_acceptances l
          WHERE l.photo_id=r.photo_id)
      AND NOT EXISTS(SELECT 1 FROM public.ctg_photo_rights_withdrawals w
          WHERE w.photo_id=r.photo_id)
    ORDER BY r.created_at
    FOR UPDATE OF r SKIP LOCKED
    LIMIT p_limit
  )
  DELETE FROM public.ctg_photo_upload_reservations r
  USING eligible e WHERE r.photo_id=e.photo_id
  RETURNING r.photo_id,'pruned_empty'::text;
END;
$body$;
REVOKE ALL ON FUNCTION public.ctg_photo_prune_empty_upload_reservations(integer,boolean)
 FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.ctg_photo_prune_empty_upload_reservations(integer,boolean)
 TO service_role;
COMMIT;

-- Do not schedule this until a retention and incident-preservation policy is
-- reviewed. In particular, it intentionally leaves ANY actual uploaded bytes
-- untouched, even if their reservation expired.
