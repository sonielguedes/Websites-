import { NextRequest, NextResponse } from "next/server";
import { isModuleSlug } from "@/lib/modules/config";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";
const TABLE = "module_records";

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

  const body = (await req.json()) as { title?: string; description?: string; status?: string };
  const payload: Record<string, string> = {};
  if (typeof body.title === "string") payload.title = body.title.trim();
  if (typeof body.description === "string") payload.description = body.description.trim();
  if (typeof body.status === "string") payload.status = body.status.trim();

  const { data, error } = await supabaseAdmin.from(TABLE).update(payload).eq("module", module).eq("id", id).select("id,module,title,description,status,created_at,updated_at").single();
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

  return NextResponse.json({ ok: true, data });
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ module: string; id: string }> }) {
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

  const { error } = await supabaseAdmin.from(TABLE).delete().eq("module", module).eq("id", id);
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

  return NextResponse.json({ ok: true });
}
