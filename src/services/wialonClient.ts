export type WialonUnit = {
  id: number;
  nm: string;
  pos?: { x?: number; y?: number; s?: number; t?: number };
};

type WialonExecResult = {
  reportResult?: { tables?: Array<{ label?: string; rows?: number; header?: string[] }> };
};

type WialonBaseResponse<T> = T & { error?: number; reason?: string };

const host = process.env.WIALON_HOST ?? "https://hst-api.wialon.com";
const token = process.env.WIALON_TOKEN;

const ajax = `${host.replace(/\/$/, "")}/wialon/ajax.html`;

async function request<T>(svc: string, params: Record<string, unknown>, sid?: string): Promise<WialonBaseResponse<T>> {
  const url = new URL(ajax);
  url.searchParams.set("svc", svc);
  url.searchParams.set("params", JSON.stringify(params));
  if (sid) url.searchParams.set("sid", sid);

  const res = await fetch(url.toString(), { method: "GET", cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Wialon HTTP ${res.status}`);
  }

  const data = (await res.json()) as WialonBaseResponse<T>;
  if ((data as { error?: number }).error) {
    throw new Error(`Wialon API error ${(data as { error?: number }).error}`);
  }
  return data;
}

export async function loginWithToken() {
  if (!token) throw new Error("WIALON_TOKEN nao configurado");
  const auth = await request<{ eid: string }>("token/login", { token, fl: 1 });
  if (!auth.eid) throw new Error("Falha ao autenticar no Wialon");
  return auth.eid;
}

export async function searchUnits(sid: string): Promise<WialonUnit[]> {
  const response = await request<{ items?: WialonUnit[] }>(
    "core/search_items",
    {
      spec: {
        itemsType: "avl_unit",
        propName: "sys_name",
        propValueMask: "*",
        sortType: "sys_name",
      },
      force: 1,
      flags: 1025,
      from: 0,
      to: 0,
    },
    sid,
  );
  return response.items ?? [];
}

export async function execUnitReport(
  sid: string,
  reportResourceId: number,
  reportTemplateId: number,
  reportObjectId: number,
  from: number,
  to: number,
): Promise<WialonExecResult> {
  await request<unknown>(
    "report/exec_report",
    {
      reportResourceId,
      reportTemplateId,
      reportObjectId,
      reportObjectSecId: 0,
      interval: { flags: 0, from, to },
      remoteExec: 1,
    },
    sid,
  );

  for (let i = 0; i < 30; i += 1) {
    const status = await request<{ status?: string }>("report/get_report_status", {}, sid);
    if (status.status === "ready") break;
    await new Promise((r) => setTimeout(r, 700));
  }

  const result = await request<WialonExecResult>("report/apply_report_result", {}, sid);
  await request<unknown>("report/cleanup_result", {}, sid);
  return result;
}

export async function logout(sid: string) {
  try {
    await request("core/logout", {}, sid);
  } catch {
    // noop
  }
}
