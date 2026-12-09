-- Brezn Deutsch: tables for synced progress. Run once in the Supabase SQL Editor.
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

create policy "read own progress" on public.progress for select using (auth.uid() = user_id);
create policy "insert own progress" on public.progress for insert with check (auth.uid() = user_id);
create policy "update own progress" on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "admins read all progress" on public.progress for select using (exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "admins see themselves" on public.admins for select using (auth.uid() = user_id);
