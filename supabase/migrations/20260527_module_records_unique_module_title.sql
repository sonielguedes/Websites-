-- Remove duplicados mantendo o registro mais recente por modulo+titulo normalizado.
delete from public.module_records m
using public.module_records d
where m.id <> d.id
  and m.module = d.module
  and lower(btrim(m.title)) = lower(btrim(d.title))
  and m.updated_at < d.updated_at;

-- Garantia estrutural contra nova duplicidade.
create unique index if not exists uq_module_records_module_title_norm
on public.module_records (module, lower(btrim(title)));
