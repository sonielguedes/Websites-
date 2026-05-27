import { NextRequest, NextResponse } from "next/server";
import { mapUnitsToDashboard } from "@/lib/mappers/wialon";
import { deriveStatusBySpeed } from "@/lib/wialonLive";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { execUnitReport, loginWithToken, logout, searchUnits } from "@/services/wialonClient";

export const runtime = "nodejs";

type SyncRequest = {
  withReport?: boolean;
  reportResourceId?: number;
  reportTemplateId?: number;
  reportObjectId?: number;
  from?: number;
  to?: number;
};

export async function POST(req: NextRequest) {
  let sid = "";
  try {
    const supabaseAdmin = getSupabaseAdmin();
    const body = (await req.json().catch(() => ({}))) as SyncRequest;
    sid = await loginWithToken();

    const units = await searchUnits(sid);
    const mappedUnits = mapUnitsToDashboard(units);
    const syncedAt = new Date().toISOString();
    const rows = units.map((u) => ({
      unit_id: u.id,
      name: u.nm,
      lat: u.pos?.y ?? null,
      lng: u.pos?.x ?? null,
      speed: u.pos?.s ?? 0,
      status: deriveStatusBySpeed(u.pos?.s ?? 0),
      position_at: u.pos?.t ? new Date(u.pos.t * 1000).toISOString() : null,
      synced_at: syncedAt,
      source: "wialon",
    }));

    const { error: upsertError } = await supabaseAdmin
      .from("wialon_units_live")
      .upsert(rows, { onConflict: "unit_id" });
    if (upsertError) throw new Error(upsertError.message);

    await supabaseAdmin.from("wialon_sync_log").insert({
      provider: "wialon",
      status: "success",
      total_units: rows.length,
      payload: { fetchedAt: syncedAt },
    });

    let report: unknown = null;
    if (body.withReport && body.reportResourceId && body.reportTemplateId && body.reportObjectId && body.from && body.to) {
      report = await execUnitReport(
        sid,
        body.reportResourceId,
        body.reportTemplateId,
        body.reportObjectId,
        body.from,
        body.to,
      );
    }

    return NextResponse.json({
      ok: true,
      count: mappedUnits.length,
      units: mappedUnits,
      report,
      fetchedAt: syncedAt,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Falha desconhecida";
    try {
      const supabaseAdmin = getSupabaseAdmin();
      await supabaseAdmin.from("wialon_sync_log").insert({ provider: "wialon", status: "error", total_units: 0, payload: { message } });
    } catch {
      // noop
    }
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  } finally {
    if (sid) await logout(sid);
  }
}

export async function GET(req: NextRequest) {
  return POST(req);
}
