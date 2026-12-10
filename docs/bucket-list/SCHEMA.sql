begin;

create table public.fan_bucket_list (
  user_id uuid not null references auth.users(id) on delete cascade,
  href text not null check (href ~ '^/(experiences/[a-z0-9-]+|around-campus/[a-z0-9-]+/[a-z0-9-]+)$' and length(href) <= 240),
  revision uuid not null default gen_random_uuid(),
  item jsonb not null check (
    jsonb_typeof(item) = 'object'
    and octet_length(item::text) <= 2400
    and item ? 'href'
    and item->>'href' = href
    and item ? 'title'
    and jsonb_typeof(item->'title') = 'string'
    and item ? 'category'
    and item->>'category' in ('Experiences', 'Sites', 'Eats')
  ),
  primary key (user_id, href)
);

alter table public.fan_bucket_list enable row level security;
revoke all on public.fan_bucket_list from public, anon, authenticated;
grant select, insert, update, delete on public.fan_bucket_list to authenticated;

create policy "Fans read their own bucket list"
  on public.fan_bucket_list for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Fans add their own bucket list items"
  on public.fan_bucket_list for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Fans update their own bucket list items"
  on public.fan_bucket_list for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Fans remove their own bucket list items"
  on public.fan_bucket_list for delete to authenticated
  using ((select auth.uid()) = user_id);

commit;
