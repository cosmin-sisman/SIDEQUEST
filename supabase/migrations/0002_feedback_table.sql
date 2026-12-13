create table if not exists public.feedback (
  id bigint generated always as identity primary key,
  fan_id uuid references public.fans(id) on delete set null,
  rating int,
  message text,
  page text,
  created_at timestamptz not null default now()
);
alter table public.feedback enable row level security;
