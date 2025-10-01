-- Supabase schema for Team Leave Calendar
-- Run this script in the Supabase SQL editor (SQL Editor -> New Query).

-- Users table stores authentication and profile information
create table if not exists public.users (
  email text primary key,
  password text not null,
  first_name text not null,
  role text not null default 'member',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Leave records table references users.email
create table if not exists public.leaves (
  leave_id uuid primary key,
  user_id text not null references public.users(email) on delete cascade,
  leave_type text not null check (leave_type in ('Annual Leave', 'Sick Leave')),
  start_date date not null,
  end_date date not null,
  duration numeric(5,2) not null,
  reason text,
  status text not null default 'approved',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Optional helper index for faster date range queries on leaves
create index if not exists idx_leaves_date_range on public.leaves (start_date, end_date);

-- Trigger to keep users.updated_at in sync
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at := now();
  return new;
end;
$$ language plpgsql;

create trigger trg_users_set_updated
before update on public.users
for each row execute function public.set_updated_at();

create trigger trg_leaves_set_updated
before update on public.leaves
for each row execute function public.set_updated_at();
