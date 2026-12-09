-- Jalankan di Supabase Dashboard > SQL Editor > New query.
create table if not exists public.missions (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) > 0),
  description text,
  status text not null default 'pending' check (status in ('pending', 'in_progress', 'completed')),
  owner_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.missions enable row level security;

drop policy if exists "Users can view their own missions" on public.missions;
create policy "Users can view their own missions" on public.missions
for select to authenticated using (auth.uid() = owner_id);

drop policy if exists "Users can create their own missions" on public.missions;
create policy "Users can create their own missions" on public.missions
for insert to authenticated with check (auth.uid() = owner_id);

drop policy if exists "Users can update their own missions" on public.missions;
create policy "Users can update their own missions" on public.missions
for update to authenticated using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

drop policy if exists "Users can delete their own missions" on public.missions;
create policy "Users can delete their own missions" on public.missions
for delete to authenticated using (auth.uid() = owner_id);
