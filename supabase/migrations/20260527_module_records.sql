create extension if not exists "pgcrypto";

create table if not exists public.module_records (
  id uuid primary key default gen_random_uuid(),
  module text not null,
  title text not null,
  description text not null default '',
  status text not null default 'ativo',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_module_records_module_updated_at on public.module_records(module, updated_at desc);
create index if not exists idx_module_records_status on public.module_records(status);

create or replace function public.set_updated_at_module_records()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_set_updated_at_module_records on public.module_records;
create trigger trg_set_updated_at_module_records
before update on public.module_records
for each row
execute function public.set_updated_at_module_records();
