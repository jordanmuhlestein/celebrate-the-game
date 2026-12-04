-- Phase 2: narrowly scoped service-only RPC facade for private CTG contributor pilot.
-- Apply ONLY on isolated CTG Development project. Never apply to production.
begin;
create table if not exists ctg_contributions.intake_rate_windows (
  visitor_digest text not null check (visitor_digest ~ '^[a-f0-9]{64}$'),
  hour_start timestamptz not null,
  attempts integer not null default 1 check (attempts between 1 and 100000),
  primary key (visitor_digest, hour_start)
);
alter table ctg_contributions.intake_rate_windows enable row level security;
revoke all on ctg_contributions.intake_rate_windows from public, anon, authenticated;
grant select, insert, update, delete on ctg_contributions.intake_rate_windows to service_role;

-- All public RPC functions below are REVOKED from browser/client DB roles.
-- Only the privileged server-side pilot can call them.
create or replace function public.ctg_pilot_enqueue(
  p_payload jsonb, p_token_hash text, p_visitor_digest text, p_expires_at timestamptz
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  n integer;
  sid uuid;
begin
  if p_payload is null or jsonb_typeof(p_payload) <> 'object'
      or p_token_hash !~ '^[a-f0-9]{64}$'
      or p_visitor_digest !~ '^[a-f0-9]{64}$'
      or p_expires_at <= now() or p_expires_at > now() + interval '40 days' then
    raise exception 'Invalid intake data';
  end if;
  insert into ctg_contributions.intake_rate_windows(visitor_digest, hour_start)
    values(p_visitor_digest, date_trunc('hour', now()))
    on conflict(visitor_digest,hour_start)
    do update set attempts=ctg_contributions.intake_rate_windows.attempts+1
    returning attempts into n;
  if n > 6 then raise exception 'Submission limit reached'; end if;
  if p_payload->>'kind' not in ('story','photo','correction')
    or length(btrim(coalesce(p_payload->>'school_name',''))) not between 2 and 160
    or length(btrim(coalesce(p_payload->>'description',''))) not between 5 and 6000
    or (p_payload->>'kind'='correction' and
        coalesce(p_payload->>'proposed_correction_url','') not like 'https://celebratethegame.org/%' and
        coalesce(p_payload->>'proposed_correction_url','') not like 'https://www.celebratethegame.org/%')
  then raise exception 'Invalid contribution fields'; end if;
  insert into ctg_contributions.contributor_submissions
    (kind, school_name, title, description, evidence_notes, proposed_correction_url,
     contributor_role, contributor_name, contributor_email, email_updates_opt_in,
     status_token_sha256, status_token_expires_at)
  values
    (p_payload->>'kind', p_payload->>'school_name', p_payload->>'title',
     p_payload->>'description', p_payload->>'evidence_notes',
     p_payload->>'proposed_correction_url',p_payload->>'contributor_role',
     p_payload->>'contributor_name',p_payload->>'contributor_email',
     coalesce((p_payload->>'email_updates_opt_in')::boolean,false),
     p_token_hash, p_expires_at)
  returning id into sid;
  insert into ctg_contributions.submission_events(submission_id,event_type)
    values(sid,'received');
  return jsonb_build_object('id',sid,'status','received');
end;
$$;

create or replace function public.ctg_pilot_attach_photo(
  p_submission_id uuid,p_details jsonb,p_consent jsonb
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  asset_id uuid;
begin
  if not exists (select 1 from ctg_contributions.contributor_submissions
       where id=p_submission_id and kind='photo' and status='received') then
    raise exception 'Invalid photo submission';
  end if;
  if p_details->>'object_path' not like 'quarantine/' || p_submission_id::text || '/%'
     or (p_details->>'sha256') !~ '^[a-f0-9]{64}$'
     or (p_details->>'mime_type') not in ('image/jpeg','image/png','image/webp')
     or (p_details->>'byte_size')::bigint not between 1 and 4194304 then
    raise exception 'Invalid private photo metadata';
  end if;
  if p_consent->>'agreement_version' is null
     or p_consent->>'consent_text_snapshot' is null
     or length(p_consent->>'consent_text_snapshot') < 80
     or coalesce((p_consent->>'website_license_granted')::boolean,false) is distinct from true
     or coalesce((p_consent->>'affirms_legal_age_and_authority')::boolean,false) is distinct from true then
    raise exception 'Explicit versioned license consent is required';
  end if;
  insert into ctg_contributions.submission_assets
    (submission_id,object_path,original_filename,mime_type,byte_size,sha256)
  values (p_submission_id,p_details->>'object_path',p_details->>'original_filename',
    p_details->>'mime_type',(p_details->>'byte_size')::bigint,p_details->>'sha256')
  returning id into asset_id;
  insert into ctg_contributions.photo_permissions
    (asset_id,agreement_version,rights_holder,affirms_legal_age_and_authority,
     website_license_granted,promotional_license_granted,public_credit_preference,
     consent_text_snapshot,contributor_attestation)
  values
    (asset_id,p_consent->>'agreement_version',p_consent->>'rights_holder',true,true,
     coalesce((p_consent->>'promotional_license_granted')::boolean,false),
     p_consent->>'public_credit_preference',p_consent->>'consent_text_snapshot',
     p_consent->>'contributor_attestation');
  insert into ctg_contributions.submission_events(submission_id,event_type,event_detail)
     values(p_submission_id,'photo_quarantined',jsonb_build_object('asset_id',asset_id));
  return jsonb_build_object('asset_id',asset_id,'scan_status','quarantined');
end;
$$;

create or replace function public.ctg_pilot_get_status(p_token_hash text)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('status',s.status,'received_at',s.received_at,
      'updated_at',s.updated_at)
  from ctg_contributions.contributor_submissions s
  where s.status_token_sha256=p_token_hash and s.status_token_expires_at>now()
  limit 1
$$;

create or replace function public.ctg_pilot_editor_queue(p_limit integer default 50)
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(to_jsonb(q)), '[]'::jsonb) from (
    select s.id,s.kind,s.school_name,s.title,s.description,s.evidence_notes,
      s.proposed_correction_url,s.contributor_name,s.contributor_email,
      s.status,s.received_at,s.updated_at,
      (select count(*) from ctg_contributions.submission_assets a
        where a.submission_id=s.id) as photo_count,
      (select coalesce(jsonb_agg(jsonb_build_object('id',a.id,'filename',a.original_filename,
        'scan_status',a.scan_status,'mime_type',a.mime_type)),'[]'::jsonb)
        from ctg_contributions.submission_assets a where a.submission_id=s.id) as photos
    from ctg_contributions.contributor_submissions s
    where s.status<>'quarantined'
    order by case s.status when 'ready_for_review' then 0
      when 'received' then 1 when 'research' then 2
      when 'needs_information' then 3 else 4 end, s.received_at desc
    limit least(greatest(p_limit,1),100)
  ) q
$$;

create or replace function public.ctg_pilot_editor_decide(
  p_submission_id uuid,p_action text,p_reviewer_id uuid,p_notes text default null
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  previous_state text;
  next_state text;
  review_decision text;
begin
  if p_action not in ('approve_draft','research','request_information','decline')
      or p_reviewer_id is null or length(coalesce(p_notes,'')) > 3000 then
    raise exception 'Invalid review request';
  end if;
  select status into previous_state from ctg_contributions.contributor_submissions
     where id=p_submission_id for update;
  if previous_state is null or previous_state in ('published','quarantined') then
    raise exception 'Submission unavailable for review';
  end if;
  next_state:=case p_action when 'approve_draft' then 'approved_for_draft'
    when 'research' then 'research'
    when 'request_information' then 'needs_information' else 'declined' end;
  review_decision:=case p_action when 'approve_draft' then 'approve'
    when 'decline' then 'decline' else 'request_information' end;
  insert into ctg_contributions.editorial_reviews
      (submission_id,review_type,decision,reviewer_user_id,reviewer_notes)
    values(p_submission_id,'editorial',review_decision,p_reviewer_id,p_notes);
  update ctg_contributions.contributor_submissions set status=next_state
    where id=p_submission_id;
  insert into ctg_contributions.submission_events
    (submission_id,event_type,actor_user_id,previous_status,next_status)
    values(p_submission_id,'review_decision',p_reviewer_id,previous_state,next_state);
  return jsonb_build_object('status',next_state,'id',p_submission_id);
end;
$$;

revoke all on function public.ctg_pilot_enqueue(jsonb,text,text,timestamptz) from public,anon,authenticated;
revoke all on function public.ctg_pilot_attach_photo(uuid,jsonb,jsonb) from public,anon,authenticated;
revoke all on function public.ctg_pilot_get_status(text) from public,anon,authenticated;
revoke all on function public.ctg_pilot_editor_queue(integer) from public,anon,authenticated;
revoke all on function public.ctg_pilot_editor_decide(uuid,text,uuid,text) from public,anon,authenticated;
grant execute on function public.ctg_pilot_enqueue(jsonb,text,text,timestamptz) to service_role;
grant execute on function public.ctg_pilot_attach_photo(uuid,jsonb,jsonb) to service_role;
grant execute on function public.ctg_pilot_get_status(text) to service_role;
grant execute on function public.ctg_pilot_editor_queue(integer) to service_role;
grant execute on function public.ctg_pilot_editor_decide(uuid,text,uuid,text) to service_role;
commit;