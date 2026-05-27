import { NextRequest, NextResponse } from "next/server";
import { mapUnitsToDashboard } from "@/lib/mappers/wialon";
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
    const body = (await req.json().catch(() => ({}))) as SyncRequest;
    sid = await loginWithToken();

    const units = await searchUnits(sid);
    const mappedUnits = mapUnitsToDashboard(units);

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
      fetchedAt: new Date().toISOString(),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Falha desconhecida";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  } finally {
    if (sid) await logout(sid);
  }
}
