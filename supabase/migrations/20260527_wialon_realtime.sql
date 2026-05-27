create table if not exists public.wialon_units_live (
  unit_id bigint primary key,
  name text not null,
  lat double precision,
  lng double precision,
  speed double precision not null default 0,
  status text not null default 'offline',
  position_at timestamptz,
  synced_at timestamptz not null default now(),
  source text not null default 'wialon'
);

create index if not exists idx_wialon_units_live_synced_at
  on public.wialon_units_live(synced_at desc);

create table if not exists public.wialon_sync_log (
  id uuid primary key default gen_random_uuid(),
  provider text not null default 'wialon',
  status text not null,
  total_units integer not null default 0,
  payload jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_wialon_sync_log_created_at
  on public.wialon_sync_log(created_at desc);
