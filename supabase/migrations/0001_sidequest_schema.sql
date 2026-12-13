-- SIDEQUEST schema. All reads/writes go through the Next.js server with the service role;
-- RLS is on everywhere and only the public live feed is readable from the browser (realtime).

create table public.fans (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null default 'Friend',
  last_name text,
  colour text not null default '#d4ff3a',
  city text default 'Bucharest',
  tastes text[] not null default '{}',
  connections jsonb not null default '{}',
  permissions jsonb not null default '{}',
  settings jsonb not null default '{}',
  xp int not null default 0,
  season_xp int not null default 0,
  points int not null default 0,
  streak int not null default 0,
  streak_freezes int not null default 0,
  last_quest_day date,
  invite_code text unique not null default upper(substr(md5(random()::text), 1, 6)),
  invited_by uuid references public.fans(id) on delete set null,
  status text not null default 'active' check (status in ('active','hold','deleting')),
  delete_after timestamptz,
  onboarded boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.events (
  id text primary key,
  name text not null,
  kind text default 'festival',
  city text,
  venue text,
  starts_at timestamptz,
  ends_at timestamptz,
  status text not null default 'draft' check (status in ('draft','live','ended')),
  img text,
  organizer text default 'Northlight Events',
  description text,
  data jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table public.places (
  id text primary key,
  event_id text references public.events(id) on delete cascade,
  name text not null,
  kind text not null default 'zone',
  brand text,
  lat double precision,
  lng double precision,
  radius_m int default 60,
  map_x numeric,
  map_y numeric,
  density text default 'free' check (density in ('free','busy','full')),
  img text,
  data jsonb not null default '{}'
);

create table public.rewards (
  id text primary key,
  event_id text references public.events(id) on delete set null,
  name text not null,
  description text,
  kind text not null default 'prize' check (kind in ('prize','shop','perk')),
  brand text,
  img text,
  cost_points int,
  stock int,
  stock_total int,
  held int not null default 0,
  hold_minutes int default 60,
  fallback_points int default 0,
  pickup_place_id text references public.places(id) on delete set null,
  status text not null default 'live' check (status in ('draft','live','paused')),
  sort int default 0,
  data jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table public.quests (
  id text primary key,
  event_id text references public.events(id) on delete set null,
  title text not null,
  summary text,
  story text,
  form text not null check (form in ('daily','weekly','chain','collection','season','team')),
  brand text,
  img text,
  xp int not null default 0,
  points int not null default 0,
  reward_id text references public.rewards(id) on delete set null,
  status text not null default 'live' check (status in ('draft','pending','live','paused','ended')),
  featured boolean not null default false,
  sort int default 0,
  starts_at timestamptz,
  ends_at timestamptz,
  requires jsonb not null default '{}',
  anti_cheat jsonb not null default '{}',
  on_fail jsonb not null default '{}',
  data jsonb not null default '{}',
  created_by text,
  created_at timestamptz not null default now()
);

create table public.quest_steps (
  id text primary key,
  quest_id text not null references public.quests(id) on delete cascade,
  idx int not null default 0,
  title text not null,
  summary text,
  proof_type text not null,
  place_id text references public.places(id) on delete set null,
  xp int not null default 0,
  img text,
  config jsonb not null default '{}'
);
create index on public.quest_steps (quest_id, idx);

create table public.completions (
  id uuid primary key default gen_random_uuid(),
  fan_id uuid not null references public.fans(id) on delete cascade,
  quest_id text not null references public.quests(id) on delete cascade,
  step_id text not null references public.quest_steps(id) on delete cascade,
  period text not null default 'once',
  status text not null check (status in ('passed','review','rejected')),
  score numeric,
  proof jsonb not null default '{}',
  reason text,
  reviewed_by text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
create unique index completions_once on public.completions (fan_id, step_id, period) where status in ('passed','review');
create index on public.completions (status, created_at desc);

create table public.tickets (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  fan_id uuid not null references public.fans(id) on delete cascade,
  reward_id text not null references public.rewards(id) on delete cascade,
  source text not null default 'quest' check (source in ('quest','shop')),
  quest_id text references public.quests(id) on delete set null,
  status text not null default 'held' check (status in ('held','redeemed','expired','cancelled')),
  created_at timestamptz not null default now(),
  expires_at timestamptz,
  redeemed_at timestamptz,
  redeemed_by text,
  stand text
);

create table public.quest_completions (
  fan_id uuid not null references public.fans(id) on delete cascade,
  quest_id text not null references public.quests(id) on delete cascade,
  period text not null default 'once',
  xp int not null default 0,
  points int not null default 0,
  ticket_id uuid references public.tickets(id) on delete set null,
  completed_at timestamptz not null default now(),
  primary key (fan_id, quest_id, period)
);

create table public.ledger (
  id bigint generated always as identity primary key,
  fan_id uuid not null references public.fans(id) on delete cascade,
  kind text not null check (kind in ('xp','points')),
  delta int not null,
  reason text not null,
  ref text,
  created_at timestamptz not null default now()
);
create index on public.ledger (fan_id, created_at desc);

create table public.badges (
  id text primary key,
  name text not null,
  description text,
  icon text,
  colour text,
  sort int default 0,
  data jsonb not null default '{}'
);
create table public.fan_badges (
  fan_id uuid not null references public.fans(id) on delete cascade,
  badge_id text not null references public.badges(id) on delete cascade,
  earned_at timestamptz not null default now(),
  primary key (fan_id, badge_id)
);

create table public.friendships (
  fan_id uuid not null references public.fans(id) on delete cascade,
  friend_id uuid not null references public.fans(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (fan_id, friend_id)
);

create table public.schedule (
  id text primary key,
  event_id text references public.events(id) on delete cascade,
  artist text not null,
  stage text,
  starts_at timestamptz,
  ends_at timestamptz,
  img text,
  genre text,
  data jsonb not null default '{}'
);

create table public.feed (
  id bigint generated always as identity primary key,
  event_id text,
  kind text not null,
  first_name text,
  colour text,
  text text not null,
  meta jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index on public.feed (created_at desc);

create table public.live_moments (
  id uuid primary key default gen_random_uuid(),
  event_id text,
  quest_id text references public.quests(id) on delete set null,
  title text not null,
  artist text,
  started_by text,
  starts_at timestamptz not null default now(),
  ends_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table public.inbox (
  id bigint generated always as identity primary key,
  fan_id uuid references public.fans(id) on delete cascade,
  title text not null,
  body text,
  href text,
  kind text default 'info',
  created_at timestamptz not null default now()
);
create table public.inbox_reads (
  fan_id uuid not null references public.fans(id) on delete cascade,
  inbox_id bigint not null references public.inbox(id) on delete cascade,
  primary key (fan_id, inbox_id)
);

create table public.staff (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users(id) on delete cascade,
  name text not null,
  email text,
  role text not null check (role in ('owner','organizer','moderator','brand','artist','crew_lead','crew')),
  org text,
  brand text,
  artist text,
  stand_place_id text references public.places(id) on delete set null,
  stand_code text,
  pin text,
  created_at timestamptz not null default now()
);

create table public.flags (
  id uuid primary key default gen_random_uuid(),
  fan_id uuid not null references public.fans(id) on delete cascade,
  rule text not null,
  detail text,
  status text not null default 'open' check (status in ('open','cleared','upheld')),
  fan_reply text,
  decided_by text,
  created_at timestamptz not null default now(),
  decided_at timestamptz
);

-- RLS: on everywhere, no policies = server (service role) only.
do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;

-- The live feed and live moments are public (first names only) so the wall can subscribe in the browser.
create policy "feed is public" on public.feed for select to anon, authenticated using (true);
create policy "live moments are public" on public.live_moments for select to anon, authenticated using (true);
alter publication supabase_realtime add table public.feed, public.live_moments;

-- Atomic primitives, callable by the server only.
create or replace function public.award(p_fan uuid, p_xp int, p_points int, p_reason text, p_ref text default null)
returns public.fans language plpgsql set search_path = public as $$
declare f public.fans;
begin
  if coalesce(p_xp, 0) <> 0 then insert into ledger (fan_id, kind, delta, reason, ref) values (p_fan, 'xp', p_xp, p_reason, p_ref); end if;
  if coalesce(p_points, 0) <> 0 then insert into ledger (fan_id, kind, delta, reason, ref) values (p_fan, 'points', p_points, p_reason, p_ref); end if;
  update fans set xp = xp + coalesce(p_xp, 0), season_xp = season_xp + coalesce(p_xp, 0), points = points + coalesce(p_points, 0)
    where id = p_fan returning * into f;
  return f;
end $$;

create or replace function public.spend_points(p_fan uuid, p_cost int, p_reason text, p_ref text default null)
returns boolean language plpgsql set search_path = public as $$
begin
  update fans set points = points - p_cost where id = p_fan and points >= p_cost;
  if not found then return false; end if;
  insert into ledger (fan_id, kind, delta, reason, ref) values (p_fan, 'points', -p_cost, p_reason, p_ref);
  return true;
end $$;

-- Reserve one unit of a limited reward and issue a ticket. Returns null when stock is gone.
create or replace function public.issue_ticket(p_fan uuid, p_reward text, p_source text, p_quest text default null)
returns public.tickets language plpgsql set search_path = public as $$
declare r public.rewards; t public.tickets; c text;
begin
  update rewards set held = held + 1 where id = p_reward and status = 'live' and (stock is null or stock - held > 0) returning * into r;
  if not found then return null; end if;
  c := upper(substr(translate(encode(gen_random_bytes(6), 'base64'), '+/=OIl01', 'XYZABCDE'), 1, 3) || '-' || substr(translate(encode(gen_random_bytes(6), 'base64'), '+/=OIl01', 'XYZABCDE'), 1, 3));
  insert into tickets (code, fan_id, reward_id, source, quest_id, expires_at)
    values (c, p_fan, p_reward, p_source, p_quest, now() + make_interval(mins => coalesce(r.hold_minutes, 60)))
    returning * into t;
  return t;
end $$;

-- Crew scan: one ticket is handed over once, and stock goes down at that moment.
create or replace function public.redeem_ticket(p_code text, p_by text, p_stand text default null)
returns jsonb language plpgsql set search_path = public as $$
declare t public.tickets; r public.rewards; f public.fans;
begin
  select * into t from tickets where code = upper(trim(p_code)) for update;
  if not found then return jsonb_build_object('ok', false, 'reason', 'unknown', 'message', 'This code is not a SIDEQUEST ticket.'); end if;
  select * into r from rewards where id = t.reward_id;
  select * into f from fans where id = t.fan_id;
  if t.status = 'redeemed' then
    return jsonb_build_object('ok', false, 'reason', 'already_redeemed', 'message', 'Already handed over.', 'redeemed_at', t.redeemed_at, 'redeemed_by', t.redeemed_by, 'reward', r.name, 'first_name', f.first_name);
  end if;
  if t.status <> 'held' or (t.expires_at is not null and t.expires_at < now()) then
    if t.status = 'held' then
      update tickets set status = 'expired' where id = t.id;
      update rewards set held = greatest(held - 1, 0) where id = r.id;
    end if;
    return jsonb_build_object('ok', false, 'reason', 'expired', 'message', 'The hold on this prize ran out.', 'reward', r.name, 'first_name', f.first_name);
  end if;
  update tickets set status = 'redeemed', redeemed_at = now(), redeemed_by = p_by, stand = p_stand where id = t.id;
  update rewards set stock = case when stock is null then null else greatest(stock - 1, 0) end, held = greatest(held - 1, 0) where id = r.id returning * into r;
  insert into feed (event_id, kind, first_name, colour, text, meta)
    values (r.event_id, 'redeem', f.first_name, f.colour, f.first_name || ' picked up ' || r.name, jsonb_build_object('reward_id', r.id, 'stand', p_stand));
  return jsonb_build_object('ok', true, 'reward', r.name, 'reward_id', r.id, 'first_name', f.first_name, 'colour', f.colour, 'stock_left', r.stock, 'code', t.code);
end $$;

revoke execute on function public.award(uuid, int, int, text, text) from public, anon, authenticated;
revoke execute on function public.spend_points(uuid, int, text, text) from public, anon, authenticated;
revoke execute on function public.issue_ticket(uuid, text, text, text) from public, anon, authenticated;
revoke execute on function public.redeem_ticket(text, text, text) from public, anon, authenticated;
grant execute on function public.award(uuid, int, int, text, text) to service_role;
grant execute on function public.spend_points(uuid, int, text, text) to service_role;
grant execute on function public.issue_ticket(uuid, text, text, text) to service_role;
grant execute on function public.redeem_ticket(text, text, text) to service_role;

-- Storage: catalog pictures are public, proof photos are private (served with signed URLs).
insert into storage.buckets (id, name, public) values ('media', 'media', true), ('proofs', 'proofs', false)
on conflict (id) do nothing;
