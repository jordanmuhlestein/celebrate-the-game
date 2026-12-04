-- CELEBRATE THE GAME: PHASE 1 PRIVATE CONTRIBUTION FOUNDATION
-- Applied to the dedicated CTG Development project on December 3, 2026.
-- Production remains unchanged; apply there only after separate authorization.
-- This file tracks the Supabase-issued migration version 20261204031033.
-- The schema is intentionally outside the exposed Data API schemas.

create schema if not exists ctg_contributions;
revoke all on schema ctg_contributions from public, anon, authenticated;
grant usage on schema ctg_contributions to service_role;

create table if not exists ctg_contributions.contributor_submissions (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('story', 'photo', 'correction')),
  school_id bigint,
  school_name text not null check (length(btrim(school_name)) between 2 and 160),
  source_page text,
  title text check (title is null or length(title) <= 180),
  description text not null check (length(btrim(description)) between 5 and 6000),
  evidence_notes text check (evidence_notes is null or length(evidence_notes) <= 4000),
  proposed_correction_url text,
  contributor_role text check (contributor_role is null or contributor_role in
    ('fan','alumnus','student','university_representative','photographer','other')),
  contributor_name text,
  contributor_email text,
  email_updates_opt_in boolean not null default false,
  affiliation_verified_at timestamptz,
  affiliation_verified_by uuid,
  status text not null default 'received' check (status in
    ('received','needs_information','research','ready_for_review',
     'approved_for_draft','declined','published','quarantined')),
  spam_flag boolean not null default false,
  status_token_sha256 text unique
    check (status_token_sha256 is null or status_token_sha256 ~ '^[a-f0-9]{64}$'),
  status_token_expires_at timestamptz,
  received_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  constraint no_orphan_status_token check (
    (status_token_sha256 is null and status_token_expires_at is null) or
    (status_token_sha256 is not null and status_token_expires_at is not null)
  ),
  constraint no_unexplained_publication check (
    published_at is null or status = 'published'
  )
);
create index if not exists ctg_submission_queue_idx
  on ctg_contributions.contributor_submissions (status, received_at desc);
create index if not exists ctg_submission_school_idx
  on ctg_contributions.contributor_submissions (school_name);

create table if not exists ctg_contributions.submission_assets (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references ctg_contributions.contributor_submissions(id) on delete restrict,
  object_path text not null unique,
  original_filename text not null,
  mime_type text not null check (mime_type in ('image/jpeg','image/png','image/webp')),
  byte_size bigint not null check (byte_size > 0 and byte_size <= 12582912),
  sha256 text not null check (sha256 ~ '^[a-f0-9]{64}$'),
  scan_status text not null default 'quarantined'
    check (scan_status in ('quarantined','scanning','clean','rejected')),
  created_at timestamptz not null default now(),
  scanned_at timestamptz,
  constraint quarantine_asset_path check (
    object_path like 'quarantine/%' and position('..' in object_path) = 0
  )
);
create index if not exists ctg_asset_submission_idx
  on ctg_contributions.submission_assets (submission_id);

-- Immutable evidence of express opt-in. Revocations are new append-only
-- submission_events entries, not edits to signed consent history.
create table if not exists ctg_contributions.photo_permissions (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references ctg_contributions.submission_assets(id) on delete restrict,
  agreement_version text not null,
  accepted_at timestamptz not null default now(),
  rights_holder text not null,
  affirms_legal_age_and_authority boolean not null
    check (affirms_legal_age_and_authority = true),
  website_license_granted boolean not null
    check (website_license_granted = true),
  promotional_license_granted boolean not null default false,
  public_credit_preference text not null
    check (public_credit_preference in ('name','verified_organization','none')),
  consent_text_snapshot text not null,
  contributor_attestation text not null,
  created_at timestamptz not null default now()
);
create index if not exists ctg_permissions_asset_idx
  on ctg_contributions.photo_permissions (asset_id, accepted_at desc);

create table if not exists ctg_contributions.editorial_reviews (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references ctg_contributions.contributor_submissions(id) on delete restrict,
  asset_id uuid references ctg_contributions.submission_assets(id) on delete restrict,
  review_type text not null check (review_type in ('editorial','photo_rights')),
  decision text not null check (decision in
    ('approve','decline','request_information','rights_approved','rights_declined')),
  reviewer_user_id uuid not null,
  reviewer_notes text,
  reviewed_at timestamptz not null default now(),
  constraint review_action_matches_type check (
    (review_type = 'editorial' and asset_id is null
      and decision in ('approve','decline','request_information')) or
    (review_type = 'photo_rights' and asset_id is not null
      and decision in ('rights_approved','rights_declined'))
  )
);
create index if not exists ctg_reviews_submission_idx
  on ctg_contributions.editorial_reviews (submission_id, review_type, reviewed_at desc, id desc);

create table if not exists ctg_contributions.submission_events (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references ctg_contributions.contributor_submissions(id) on delete restrict,
  event_type text not null check (length(btrim(event_type)) between 3 and 100),
  actor_user_id uuid,
  previous_status text,
  next_status text,
  event_detail jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null default now()
);
create index if not exists ctg_events_submission_idx
  on ctg_contributions.submission_events (submission_id, occurred_at desc);

-- Intake must always enter the moderation queue rather than inserting
-- directly as approved, published or spam-cleared.
create or replace function ctg_contributions.guard_submission_intake()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  if new.status <> 'received' or new.published_at is not null
      or new.affiliation_verified_at is not null or new.affiliation_verified_by is not null
      or new.spam_flag then
    raise exception 'New submissions must enter the unverified received queue';
  end if;
  return new;
end;
$$;
drop trigger if exists ctg_intake_initial_status on ctg_contributions.contributor_submissions;
create trigger ctg_intake_initial_status
  before insert on ctg_contributions.contributor_submissions
  for each row execute function ctg_contributions.guard_submission_intake();

-- Audit records and license statements cannot be silently overwritten.
create or replace function ctg_contributions.reject_evidence_mutation()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  raise exception 'Evidence records are append-only; create a new event instead'
    using errcode = '23514';
end;
$$;
drop trigger if exists ctg_events_append_only on ctg_contributions.submission_events;
create trigger ctg_events_append_only
  before update or delete on ctg_contributions.submission_events
  for each row execute function ctg_contributions.reject_evidence_mutation();
drop trigger if exists ctg_permissions_append_only on ctg_contributions.photo_permissions;
create trigger ctg_permissions_append_only
  before update or delete on ctg_contributions.photo_permissions
  for each row execute function ctg_contributions.reject_evidence_mutation();
drop trigger if exists ctg_reviews_append_only on ctg_contributions.editorial_reviews;
create trigger ctg_reviews_append_only
  before update or delete on ctg_contributions.editorial_reviews
  for each row execute function ctg_contributions.reject_evidence_mutation();

-- Reject a rights review referring to an asset of another submission.
-- This guards against accidental cross-submission approval association.
create or replace function ctg_contributions.guard_review_asset()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  if new.asset_id is not null and not exists (
    select 1 from ctg_contributions.submission_assets a
    where a.id = new.asset_id and a.submission_id = new.submission_id
  ) then
    raise exception 'The reviewed asset does not belong to this submission';
  end if;
  return new;
end;
$$;
drop trigger if exists ctg_review_asset_integrity on ctg_contributions.editorial_reviews;
create trigger ctg_review_asset_integrity
  before insert on ctg_contributions.editorial_reviews
  for each row execute function ctg_contributions.guard_review_asset();

-- Defense in depth. Production publication MUST also be performed by a
-- server-authorized human reviewer in a separate reviewed application service.
create or replace function ctg_contributions.guard_publication()
returns trigger language plpgsql security invoker set search_path = '' as $$
declare
  latest_editorial_decision text;
  image_count integer;
begin
  if new.status = 'published' and old.status is distinct from 'published' then
    select r.decision into latest_editorial_decision
      from ctg_contributions.editorial_reviews r
      where r.submission_id = new.id and r.review_type = 'editorial'
      order by r.reviewed_at desc, r.id desc limit 1;
    if latest_editorial_decision is distinct from 'approve' then
      raise exception 'Human editorial approval is required before publication';
    end if;
    select count(*) into image_count from ctg_contributions.submission_assets a
      where a.submission_id = new.id;
    if new.kind = 'photo' and image_count = 0 then
      raise exception 'Photo contributions need at least one reviewed image';
    end if;
    if exists (
      select 1 from ctg_contributions.submission_assets a
      where a.submission_id = new.id and (
        a.scan_status <> 'clean'
        or not exists (
          select 1 from ctg_contributions.photo_permissions p
          where p.asset_id = a.id and p.website_license_granted
            and p.affirms_legal_age_and_authority
        )
        or (select r.decision from ctg_contributions.editorial_reviews r
            where r.asset_id = a.id and r.review_type = 'photo_rights'
            order by r.reviewed_at desc, r.id desc limit 1
           ) is distinct from 'rights_approved'
        or exists (
          select 1 from ctg_contributions.submission_events e
          where e.submission_id = new.id
            and e.event_type = 'photo_license_revoked'
            and e.event_detail ->> 'asset_id' = a.id::text
        )
      )
    ) then
      raise exception 'Each image must be scanned, licensed and rights-approved';
    end if;
    new.published_at := now();
  end if;
  if old.status = 'published' and new.status <> 'published' then
    new.published_at := null;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
drop trigger if exists ctg_publication_gate on ctg_contributions.contributor_submissions;
create trigger ctg_publication_gate
  before update on ctg_contributions.contributor_submissions
  for each row execute function ctg_contributions.guard_publication();

-- Keep the schema out of public access; use only server-owned credentials,
-- and never route anonymous requests straight to these tables.
alter table ctg_contributions.contributor_submissions enable row level security;
alter table ctg_contributions.submission_assets enable row level security;
alter table ctg_contributions.photo_permissions enable row level security;
alter table ctg_contributions.editorial_reviews enable row level security;
alter table ctg_contributions.submission_events enable row level security;
revoke all on all tables in schema ctg_contributions from public, anon, authenticated;
revoke all on all sequences in schema ctg_contributions from public, anon, authenticated;
revoke all on all functions in schema ctg_contributions from public, anon, authenticated;
grant select, insert, update, delete on all tables in schema ctg_contributions to service_role;
grant execute on all functions in schema ctg_contributions to service_role;

-- Private quarantine. No storage.objects policies are granted to anon/authenticated.
-- A separate trusted server endpoint must validate content before uploading.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('ctg-contributions-quarantine', 'ctg-contributions-quarantine', false, 12582912,
  array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
do $$
begin
  if exists (select 1 from storage.buckets
    where id = 'ctg-contributions-quarantine' and
      (public is distinct from false or file_size_limit is distinct from 12582912))
  then
    raise exception 'Existing quarantine bucket is not private or has different limit';
  end if;
end;
$$;

