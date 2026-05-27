# Project Status - Agrogrid

Atualizado em: 2026-05-27

## Concluido
- Dashboard Next.js + TypeScript + Tailwind com layout enterprise dark/agro.
- Rotas modulares criadas (dashboard, maquinas, jornadas, etc).
- CRUD modular com Supabase em `/api/modules/[module]`.
- Deploy Vercel ativo: `https://agrogrid-dev.vercel.app`.
- Fix backend para aceitar `SUPABASE_URL` fallback.
- Bloqueio de duplicidade no create (backend + mensagem de erro no frontend).
- Upsert logico no create (`upsert=true`) com atualizacao do registro existente.
- Auditoria operacional (`create/update/delete/upsert_update`) com actor/source/payload.
- Integracao Wialon realtime: sync -> Supabase -> leitura por polling no dashboard.
- Fix de build Next 16: componentes com hook client (`useWialonLive`) marcados com `"use client"`.
- Migration criada para remover duplicados antigos e criar indice unico:
  - `supabase/migrations/20260527_module_records_unique_module_title.sql`
- Migration criada para colunas de auditoria e tabela de log:
  - `supabase/migrations/20260527_module_records_upsert_audit.sql`
- Migration criada para realtime Wialon:
  - `supabase/migrations/20260527_wialon_realtime.sql`

## Pendente imediato
1. Executar migrations no Supabase SQL Editor (unicidade + upsert/auditoria).
2. Fazer novo deploy (`vercel --prod --force`).
3. Validar em producao:
   - sem upsert: duplicado deve falhar (409)
   - com upsert: duplicado deve atualizar
4. Validar trilha de auditoria via SQL na `module_records_audit`.
5. Validar Wialon realtime:
   - POST `/api/wialon/sync`
   - GET `/api/wialon/live`
   - Dashboard refletindo dispositivos online/mapa.

## Proximo passo (infra VPS/Hostinger)
1. Definir estrategia: manter Vercel (recomendado) ou migrar runtime para VPS.
2. Se VPS:
   - Instalar Node LTS + PM2 + Nginx + SSL.
   - Configurar `.env` no servidor.
   - Pipeline de deploy via GitHub Actions ou pull+pm2 reload.

## Riscos de producao
- Sem migration de unicidade aplicada, duplicidade volta a ocorrer.
- `SUPABASE_SERVICE_ROLE_KEY` exposto em cliente quebraria seguranca (manter só server-side).
- Sem backup automatico ativo no VPS (print mostra desabilitado).
