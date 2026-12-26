create table if not exists public.cv_download_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.cv_downloads (
  id bigint generated always as identity primary key,
  email text not null check (
    char_length(btrim(email)) between 3 and 254
  ),
  requested_at timestamptz not null default now()
);

alter table public.cv_download_admins enable row level security;
alter table public.cv_downloads enable row level security;

revoke all on table public.cv_download_admins from anon;
revoke all on table public.cv_download_admins from authenticated;
grant select on table public.cv_download_admins to authenticated;

drop policy if exists "CV admins can read their own authorization"
  on public.cv_download_admins;
create policy "CV admins can read their own authorization"
  on public.cv_download_admins
  for select
  to authenticated
  using (user_id = (select auth.uid()));

revoke all on table public.cv_downloads from anon;
revoke insert, update, delete on table public.cv_downloads from authenticated;
grant select on table public.cv_downloads to authenticated;
grant insert on table public.cv_downloads to service_role;
grant usage, select on sequence public.cv_downloads_id_seq to service_role;

drop policy if exists "CV admins can read CV requests"
  on public.cv_downloads;
create policy "CV admins can read CV requests"
  on public.cv_downloads
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.cv_download_admins
      where user_id = (select auth.uid())
    )
  );
