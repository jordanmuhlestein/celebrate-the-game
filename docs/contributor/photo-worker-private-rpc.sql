-- Development-only private photograph worker promotion.
-- Apply ONLY to isolated CTG contributor Supabase wkgyajmdxygnbfwxdgrz.
-- NEVER apply to CTG public content Supabase uvyojkqnuaxxellhomsp.
-- All operations are within the one Postgres transaction of this RPC.
-- An approved specialized screening provider, real malware scan and privacy
-- escalation plan are still launch blockers; this RPC alone provides none.

create or replace function public.ctg_pilot_promote_scanned_photo(
  p_photo_id uuid,
  p_original_sha256 text,
  p_derivative_path text,
  p_scanner_version text,
  p_moderation_model text,
  p_scanned_at timestamptz
)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $worker$
declare
  photo_row public.ctg_photo_submissions%rowtype;
begin
  if p_original_sha256 !~ '^[0-9a-f]{64}$'
     or p_derivative_path !~ '^safe/[0-9a-f-]{36}/[A-Za-z0-9_-]+[.]webp$'
     or p_derivative_path not like 'safe/' || p_photo_id::text || '/%'
     or length(p_scanner_version) not between 2 and 100
     or length(p_moderation_model) not between 2 and 120
     or p_scanned_at is null
     or p_scanned_at > now() + interval '1 minute'
     or p_scanned_at < now() - interval '15 minutes' then
    return false;
  end if;

  select p.* into photo_row
    from public.ctg_photo_submissions p
    where p.photo_id = p_photo_id
    for update;
  if not found
     or photo_row.screening_state <> 'scanning'
     or photo_row.scan_started_at is null
     or photo_row.scan_started_at < now() - interval '15 minutes'
     or photo_row.scan_attempts not between 1 and 3 then
    return false;
  end if;

  -- Every accepted license must match the original exact-byte hash,
  -- with no rights withdrawal at the moment of promotion.
  if not exists (
    select 1 from public.ctg_photo_license_acceptances a
      where a.photo_id = p_photo_id
        and a.photo_sha256 = p_original_sha256
        and a.website_editorial and a.consent_attested
  ) or exists (
    select 1 from public.ctg_photo_rights_withdrawals w
      where w.photo_id = p_photo_id
  ) then
    return false;
  end if;

  -- Require the derivative to have landed in the private safe bucket
  -- BEFORE the database can make it visible to protected editorial review.
  if not exists (
    select 1 from storage.objects o
      join storage.buckets b on b.id=o.bucket_id
      where o.bucket_id='ctg-fan-photo-safe-previews'
        and o.name=p_derivative_path
        and b.public=false
  ) then
    return false;
  end if;

  if exists (
    select 1 from public.ctg_photo_screening_evidence e
      where e.photo_id = p_photo_id
  ) then
    return false;
  end if;

  -- Only a trusted, service-role worker may present scanner success.
  -- Database verifies required evidence/identity, but cannot independently
  -- validate external provider qualifications or whether scans truly ran.
  insert into public.ctg_photo_screening_evidence (
    photo_id, original_sha256, scanned_at, scanner_version,
    decode_passed, malware_passed, illegal_content_precheck_passed,
    ai_moderation_passed, exif_removed, safe_derivative_path,
    moderation_model, moderation_receipt
  ) values (
    p_photo_id,p_original_sha256,p_scanned_at,p_scanner_version,
    true,true,true,true,true,p_derivative_path,
    p_moderation_model,
    jsonb_build_object('source','trusted_private_worker','recorded_at',now())
  );

  update public.ctg_photo_submissions
    set screening_state='safe_for_review',
        verified_sha256=p_original_sha256,
        safety_screened_at=now(),
        screening_details=jsonb_build_object('scanner_version',p_scanner_version)
    where photo_id=p_photo_id and screening_state='scanning';

  if not found then raise exception 'Photo state changed during protected promotion'; end if;
  return true;
end
$worker$;

revoke all on function public.ctg_pilot_promote_scanned_photo(
  uuid,text,text,text,text,timestamptz
) from public, anon, authenticated;
grant execute on function public.ctg_pilot_promote_scanned_photo(
  uuid,text,text,text,text,timestamptz
) to service_role;
comment on function public.ctg_pilot_promote_scanned_photo(
  uuid,text,text,text,text,timestamptz
) is 'Service-role only, atomic screened photo evidence + review transition for contributor-only dev database. Not a scanner.';
