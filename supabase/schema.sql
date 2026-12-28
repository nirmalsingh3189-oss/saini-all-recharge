-- Run in Supabase SQL Editor. Review policies before production.
create table if not exists public.recharge_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  mobile text not null check (mobile ~ '^[6-9][0-9]{9}$'),
  operator text not null,
  amount integer not null check (amount between 10 and 10000),
  status text not null default 'pending' check (status in ('pending','processing','success','failed')),
  created_at timestamptz not null default now()
);
alter table public.recharge_requests enable row level security;
create policy "Users can view own recharge requests" on public.recharge_requests
  for select to authenticated using (auth.uid() = user_id);
create policy "Users can create own recharge requests" on public.recharge_requests
  for insert to authenticated with check (auth.uid() = user_id);
-- Admin access must be implemented with a server-side role table/policy before exposing
-- cross-user records. Do not grant public or anon access to this table.