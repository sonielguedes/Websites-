"use client";

import { footerStatus } from "@/lib/mockData";
import { useWialonLive } from "@/hooks/useWialonLive";

const toneClass = { green: "text-lime-400", blue: "text-blue-400", neutral: "text-slate-300" };

export function StatusFooter() {
  const live = useWialonLive();
  const dynamic = live
    ? [
        { label: "Sincronizacao", value: live.meta.updatedAt ? `Sincronizado ${new Date(live.meta.updatedAt).toLocaleTimeString("pt-BR")}` : "Sem dados", tone: "green" as const },
        { label: "MQTT", value: live.meta.syncStatus === "conectado" ? "Conectado" : "Sem dados", tone: "green" as const },
        { label: "Dispositivos Online", value: `${live.meta.online} de ${live.meta.total}`, tone: "blue" as const },
        footerStatus[3],
      ]
    : footerStatus;
  return (
    <footer className="glass rounded-2xl p-4">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {dynamic.map((item) => (
          <div key={item.label}>
            <p className="text-sm text-slate-400">{item.label}</p>
            <p className={`text-lg font-semibold ${toneClass[item.tone]}`}>{item.value}</p>
          </div>
        ))}
      </div>
    </footer>
  );
}
