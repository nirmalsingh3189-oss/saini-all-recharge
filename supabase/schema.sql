-- Run in Supabase SQL Editor. Review before applying to an existing production database.
create table if not exists public.recharge_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  mobile text not null check (mobile ~ '^[6-9][0-9]{9}$'),
  operator text not null check (operator in ('Jio','Airtel','Vi','BSNL')),
  amount integer not null check (amount between 10 and 10000),
  status text not null default 'pending'
    check (status in ('pending','processing','success','failed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists recharge_requests_user_created_idx
  on public.recharge_requests (user_id, created_at desc);
create index if not exists recharge_requests_status_created_idx
  on public.recharge_requests (status, created_at desc);

alter table public.recharge_requests enable row level security;

drop policy if exists "Users can view own recharge requests" on public.recharge_requests;
create policy "Users can view own recharge requests"
  on public.recharge_requests for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can create own recharge requests" on public.recharge_requests;
create policy "Users can create own recharge requests"
  on public.recharge_requests for insert to authenticated
  with check (auth.uid() = user_id);

-- No public/anon access and no client-side update/delete policy.
-- Cross-customer admin access is performed only by the server-only service role
-- after requireAdmin() checks the signed-in user's email against ADMIN_EMAILS.
