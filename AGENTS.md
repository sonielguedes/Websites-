# AGENTS.md - Handoff de Execucao (Token Saver)

## Objetivo
Finalizar o dashboard Agrogrid com Supabase/Wialon em producao, sem rediscutir contexto.

## Estado Atual (feito)
- Next.js 16 + TS + Tailwind + layout visual pronto.
- Sidebar com todos os modulos e rotas.
- Mapa operacional (Leaflet + tiles satelite).
- API Wialon: `POST /api/wialon/sync`.
- CRUD generico Supabase funcionando:
  - `GET/POST /api/modules/[module]`
  - `PATCH/DELETE /api/modules/[module]/[id]`
- UI com feedback de erro/sucesso ao criar/ler.
- Migrations criadas:
  - `supabase/migrations/20260527_module_records.sql`
  - `supabase/migrations/20260527_module_records_rls_profiles.sql`

## Proximo minimo (ordem)
1) Rodar migrations no Supabase (as 2)
2) Rotacionar chaves expostas (`sb_secret` e publishable)
3) Configurar `app_role` no JWT (admin/gestor/operador)
4) Testar CRUD em `maquinas`, `jornadas`, `ocorrencias`
5) Deploy Hostinger + env + smoke test

## Smoke test curto
- `/api/modules/maquinas?page=1&pageSize=10` -> `ok:true`
- Criar item em `/maquinas`
- Alterar status
- Excluir item

## Regras token saver
- Nao refatorar UI agora.
- Focar somente: seguranca, dados reais, deploy.
- Reportar sempre: feito / bloqueio / proximo (3 linhas).
