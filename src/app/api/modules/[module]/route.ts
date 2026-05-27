import { NextRequest, NextResponse } from "next/server";
import { isModuleSlug } from "@/lib/modules/config";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";
const TABLE = "module_records";

export async function GET(req: NextRequest, { params }: { params: Promise<{ module: string }> }) {
  let supabaseAdmin;
  try {
    supabaseAdmin = getSupabaseAdmin();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Supabase nao configurado. Defina NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no .env.local" },
      { status: 503 },
    );
  }
  const { module } = await params;
  if (!isModuleSlug(module)) return NextResponse.json({ ok: false, error: "Modulo invalido" }, { status: 400 });

  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim() ?? "";
  const status = searchParams.get("status")?.trim() ?? "";
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const pageSize = Math.min(100, Math.max(1, Number(searchParams.get("pageSize") ?? 10)));
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabaseAdmin.from(TABLE).select("id,module,title,description,status,created_at,updated_at", { count: "exact" }).eq("module", module).order("updated_at", { ascending: false }).range(from, to);
  if (q) query = query.or(`title.ilike.%${q}%,description.ilike.%${q}%`);
  if (status) query = query.eq("status", status);

  const { data, error, count } = await query;
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

  return NextResponse.json({ ok: true, data: data ?? [], meta: { total: count ?? 0, page, pageSize, pages: Math.ceil((count ?? 0) / pageSize) } });
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ module: string }> }) {
  let supabaseAdmin;
  try {
    supabaseAdmin = getSupabaseAdmin();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Supabase nao configurado. Defina NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no .env.local" },
      { status: 503 },
    );
  }
  const { module } = await params;
  if (!isModuleSlug(module)) return NextResponse.json({ ok: false, error: "Modulo invalido" }, { status: 400 });

  const body = (await req.json()) as { title?: string; description?: string; status?: string };
  if (!body.title?.trim()) return NextResponse.json({ ok: false, error: "title obrigatorio" }, { status: 400 });

  const payload = { module, title: body.title.trim(), description: body.description?.trim() ?? "", status: body.status?.trim() || "ativo" };
  const { data, error } = await supabaseAdmin.from(TABLE).insert(payload).select("id,module,title,description,status,created_at,updated_at").single();
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

  return NextResponse.json({ ok: true, data }, { status: 201 });
}
