begin;

create or replace function public.ctg_pilot_editor_queue(p_limit integer default 50)
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(to_jsonb(q)), '[]'::jsonb) from (
    select s.id,s.kind,s.school_name,s.title,s.description,s.evidence_notes,
      s.proposed_correction_url,s.contributor_name,s.contributor_email,
      s.status,s.received_at,s.updated_at,s.published_at,
      (select e.event_detail ->> 'url'
         from ctg_contributions.submission_events e
         where e.submission_id=s.id and e.event_type='publication_recorded'
         order by e.occurred_at desc,e.id desc limit 1) as published_url,
      (select coalesce(jsonb_agg(jsonb_build_object(
          'id',e.id,'status',e.next_status,'occurred_at',e.occurred_at)
          order by e.occurred_at,e.id),'[]'::jsonb)
         from ctg_contributions.submission_events e
         where e.submission_id=s.id and e.event_type in ('review_decision','publication_recorded')
      ) as review_history,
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

-- Record an already-live story using the existing publication guard and append-only history.
create function public.ctg_pilot_editor_mark_published(
  p_submission_id uuid, p_reviewer_id uuid, p_url text, p_notes text default null
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  previous_state text;
  submission_kind text;
begin
  if p_reviewer_id is null or p_url is null or length(p_url) > 2048
      or p_url !~ '^https://celebratethegame[.]org/[^?#[:space:]]+'
      or length(coalesce(p_notes,'')) > 3000 then
    raise exception 'Invalid publication record';
  end if;

  select status,kind into previous_state,submission_kind
    from ctg_contributions.contributor_submissions
    where id=p_submission_id for update;

  if previous_state='published' and exists (
    select 1 from ctg_contributions.submission_events
    where submission_id=p_submission_id and event_type='publication_recorded'
      and event_detail ->> 'url'=p_url
  ) then
    return jsonb_build_object('id',p_submission_id,'status','published');
  end if;
  if previous_state is distinct from 'approved_for_draft' or submission_kind='photo' then
    raise exception 'An approved text submission is required';
  end if;

  update ctg_contributions.contributor_submissions set status='published'
    where id=p_submission_id;
  insert into ctg_contributions.submission_events
    (submission_id,event_type,actor_user_id,previous_status,next_status,event_detail)
    values (p_submission_id,'publication_recorded',p_reviewer_id,previous_state,'published',
      jsonb_strip_nulls(jsonb_build_object('url',p_url,'notes',p_notes)));
  return jsonb_build_object('id',p_submission_id,'status','published');
end;
$$;

revoke all on function public.ctg_pilot_editor_mark_published(uuid,uuid,text,text)
  from public,anon,authenticated;
grant execute on function public.ctg_pilot_editor_mark_published(uuid,uuid,text,text) to service_role;

commit;
