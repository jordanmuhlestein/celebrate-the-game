begin;
create table public.ctg_school_media (
 id uuid primary key default gen_random_uuid(),
 school text not null check(school ~ '^[a-z0-9-]{1,100}$'),
 kind text not null check(kind in ('photo','logo')),
 season text not null check(season in ('football','basketball','campus','any')),
 title text not null, caption text not null, alt text not null, credit text not null,
 rights_owner text not null, evidence text not null, restrictions text not null,
 expires date, priority integer not null default 0,
 approved_by uuid, approved_at timestamptz, published boolean not null default false,
 created_at timestamptz not null default now(),
 check(not published or (approved_by is not null and approved_at is not null
 and btrim(rights_owner)<>'' and btrim(evidence)<>'' and btrim(alt)<>''
 and btrim(credit)<>'' and btrim(title)<>'' and (kind='logo' or btrim(caption)<>'')))
);
alter table public.ctg_school_media enable row level security;
revoke all on public.ctg_school_media from public, anon, authenticated;
grant select,insert,update on public.ctg_school_media to service_role;
create index on public.ctg_school_media(school,published);
-- Dedicated private bucket. Restrictive policies also guard against broad existing grants.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('ctg-school-media','ctg-school-media',false,3000000,array['image/webp']);
create policy school_media_private on storage.objects as restrictive for all to anon,authenticated
using (bucket_id <> 'ctg-school-media') with check (bucket_id <> 'ctg-school-media');
commit;