import { NextRequest, NextResponse } from "next/server";
import { isModuleSlug } from "@/lib/modules/config";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";
const TABLE = "module_records";
const AUDIT_TABLE = "module_records_audit";

function getAuditContext(req: NextRequest) {
  const actor = (req.headers.get("x-user-id") ?? "system").trim() || "system";
  const source = (req.headers.get("x-source") ?? "dashboard-web").trim() || "dashboard-web";
  return { actor, source };
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ module: string; id: string }> }) {
  let supabaseAdmin;
  try {
    supabaseAdmin = getSupabaseAdmin();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Supabase nao configurado. Defina NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no .env.local" },
      { status: 503 },
    );
  }
  const { module, id } = await params;
  if (!isModuleSlug(module)) return NextResponse.json({ ok: false, error: "Modulo invalido" }, { status: 400 });

  const body = (await req.json()) as { title?: string; description?: string; status?: string; auditNote?: string };
  const { actor, source } = getAuditContext(req);
  const payload: Record<string, string> = {};
  if (typeof body.title === "string") payload.title = body.title.trim();
  if (typeof body.description === "string") payload.description = body.description.trim();
  if (typeof body.status === "string") payload.status = body.status.trim();
  payload.updated_by = actor;
  payload.source = source;

  const { data, error } = await supabaseAdmin.from(TABLE).update(payload).eq("module", module).eq("id", id).select("id,module,title,description,status,created_at,updated_at").single();
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  await supabaseAdmin.from(AUDIT_TABLE).insert({
    module,
    record_id: id,
    action: "update",
    actor,
    source,
    payload: data,
    note: body.auditNote?.trim() ?? null,
  });

  return NextResponse.json({ ok: true, data });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ module: string; id: string }> }) {
  let supabaseAdmin;
  try {
    supabaseAdmin = getSupabaseAdmin();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Supabase nao configurado. Defina NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no .env.local" },
      { status: 503 },
    );
  }
  const { module, id } = await params;
  if (!isModuleSlug(module)) return NextResponse.json({ ok: false, error: "Modulo invalido" }, { status: 400 });
  const { actor, source } = getAuditContext(req);

  const { data: beforeDelete } = await supabaseAdmin.from(TABLE).select("id,module,title,description,status,created_at,updated_at").eq("module", module).eq("id", id).maybeSingle();
  const { error } = await supabaseAdmin.from(TABLE).delete().eq("module", module).eq("id", id);
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  await supabaseAdmin.from(AUDIT_TABLE).insert({
    module,
    record_id: id,
    action: "delete",
    actor,
    source,
    payload: beforeDelete,
    note: null,
  });

  return NextResponse.json({ ok: true });
}
