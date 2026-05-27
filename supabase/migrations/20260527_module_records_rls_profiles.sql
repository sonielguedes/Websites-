-- 20260527_module_records_rls_profiles.sql
-- Hardening de RLS para module_records com perfis app_role no JWT
-- app_role esperado em auth.jwt(): { "app_role": "admin" | "gestor" | "operador" }

alter table public.module_records enable row level security;

-- Limpeza de policies antigas
DROP POLICY IF EXISTS module_records_dev_all ON public.module_records;
DROP POLICY IF EXISTS module_records_admin_all ON public.module_records;
DROP POLICY IF EXISTS module_records_gestor_read_write ON public.module_records;
DROP POLICY IF EXISTS module_records_operador_read ON public.module_records;
DROP POLICY IF EXISTS module_records_service_role_all ON public.module_records;

-- Service role sempre full (backend)
create policy module_records_service_role_all
on public.module_records
for all
to service_role
using (true)
with check (true);

-- Admin: full
create policy module_records_admin_all
on public.module_records
for all
to authenticated
using ((auth.jwt() ->> 'app_role') = 'admin')
with check ((auth.jwt() ->> 'app_role') = 'admin');

-- Gestor: leitura + escrita
create policy module_records_gestor_read_write
on public.module_records
for all
to authenticated
using ((auth.jwt() ->> 'app_role') = 'gestor')
with check ((auth.jwt() ->> 'app_role') = 'gestor');

-- Operador: somente leitura
create policy module_records_operador_read
on public.module_records
for select
to authenticated
using ((auth.jwt() ->> 'app_role') = 'operador');

-- Grants mínimos (RLS ainda manda no acesso)
grant usage on schema public to anon, authenticated, service_role;
grant select on table public.module_records to authenticated;
grant insert, update, delete on table public.module_records to authenticated;

-- Opcional dev local (DESATIVADO):
-- create policy module_records_dev_all on public.module_records
-- for all to anon using (true) with check (true);
