-- Brezn Deutsch: tables and access rules for synced progress.
-- Safe to run as often as you like: it only adds what is missing and resets the rules.

create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.progress enable row level security;
alter table public.admins enable row level security;

grant select, insert, update on public.progress to authenticated;
grant select on public.admins to authenticated;

drop policy if exists "read own progress" on public.progress;
drop policy if exists "insert own progress" on public.progress;
drop policy if exists "update own progress" on public.progress;
drop policy if exists "admins read all progress" on public.progress;
drop policy if exists "admins see themselves" on public.admins;

create policy "read own progress" on public.progress for select to authenticated using (auth.uid() = user_id);
create policy "insert own progress" on public.progress for insert to authenticated with check (auth.uid() = user_id);
create policy "update own progress" on public.progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "admins see themselves" on public.admins for select to authenticated using (auth.uid() = user_id);
create policy "admins read all progress" on public.progress for select to authenticated
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

-- Error reports from the "Fehler melden" button: anyone logged in can send, only admins can read.
create table if not exists public.reports (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null default auth.uid(),
  item text not null,
  message text not null check (char_length(message) between 3 and 1000),
  page text,
  done boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.reports enable row level security;
grant select, insert, update on public.reports to authenticated;
drop policy if exists "send reports" on public.reports;
drop policy if exists "admins read reports" on public.reports;
drop policy if exists "admins update reports" on public.reports;
create policy "send reports" on public.reports for insert to authenticated with check (user_id = auth.uid());
create policy "admins read reports" on public.reports for select to authenticated
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "admins update reports" on public.reports for update to authenticated
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

-- Check: one row per registered person, and who is admin.
select u.email,
       (p.user_id is not null) as has_progress_row,
       (a.user_id is not null) as is_admin
from auth.users u
left join public.progress p on p.user_id = u.id
left join public.admins a on a.user_id = u.id;
