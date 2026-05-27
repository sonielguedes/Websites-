alter table public.module_records
  add column if not exists created_by text not null default 'system',
  add column if not exists updated_by text not null default 'system',
  add column if not exists source text not null default 'dashboard-web';

create table if not exists public.module_records_audit (
  id uuid primary key default gen_random_uuid(),
  module text not null,
  record_id uuid,
  action text not null,
  actor text not null default 'system',
  source text not null default 'dashboard-web',
  payload jsonb,
  note text,
  created_at timestamptz not null default now()
);

create index if not exists idx_module_records_audit_module_created_at
  on public.module_records_audit(module, created_at desc);

create index if not exists idx_module_records_audit_record_id
  on public.module_records_audit(record_id);
