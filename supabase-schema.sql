create table admins(user_id uuid primary key references auth.users);
create table content(id int primary key check(id=1), data jsonb not null);
create table bookings(id uuid primary key default gen_random_uuid(), data jsonb not null check(pg_column_size(data)<8000), created_at timestamptz default now());
create function is_admin() returns boolean language sql security definer set search_path=public as
 $$ select exists(select 1 from admins where user_id=auth.uid()) $$;
alter table admins enable row level security;
alter table content enable row level security;
alter table bookings enable row level security;
create policy self on admins for select using (user_id=auth.uid());
create policy read on content for select using (true);
create policy write on content for all using (is_admin()) with check (is_admin());
create policy submit on bookings for insert with check (data->>'status'='New');
create policy manage on bookings for select using (is_admin());
create policy edit on bookings for update using (is_admin()) with check (is_admin());
insert into storage.buckets(id,name,public) values('media','media',true);
create policy upload on storage.objects for insert with check (bucket_id='media' and is_admin());
-- After creating your user in Authentication: insert into admins values('<user id>');
