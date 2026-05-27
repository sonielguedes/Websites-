import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import type { LiveSnapshot, LiveUnit } from "@/lib/wialonLive";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  try {
    const supabaseAdmin = getSupabaseAdmin();
    const shouldSync = req.nextUrl.searchParams.get("sync") === "1";
    if (shouldSync) {
      await fetch(`${req.nextUrl.origin}/api/wialon/sync`, { method: "POST", cache: "no-store" });
    }

    const { data, error } = await supabaseAdmin
      .from("wialon_units_live")
      .select("unit_id,name,lat,lng,speed,status,position_at,synced_at")
      .order("synced_at", { ascending: false })
      .limit(200);
    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

    const units = ((data ?? []) as LiveUnit[]).filter((u) => u.lat !== null && u.lng !== null);
    const updatedAt = units[0]?.synced_at ?? null;
    const online = units.filter((u) => u.speed > 0).length;

    const payload: LiveSnapshot = {
      ok: true,
      source: "supabase",
      units,
      meta: {
        total: units.length,
        online,
        updatedAt,
        syncStatus: updatedAt ? "conectado" : "sem_dados",
      },
    };
    return NextResponse.json(payload);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Falha desconhecida";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
