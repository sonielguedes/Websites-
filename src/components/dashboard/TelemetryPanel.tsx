"use client";

import { telemetry } from "@/lib/mockData";
import { iconMap } from "./iconMap";
import { useWialonLive } from "@/hooks/useWialonLive";

export function TelemetryPanel() {
  const live = useWialonLive();
  const lead = live?.units?.[0];
  const resolved = [
    { ...telemetry[0], value: lead ? `${Math.round(900 + lead.speed * 120)} rpm` : telemetry[0].value },
    { ...telemetry[1], value: lead ? `${lead.speed.toFixed(1).replace(".", ",")} km/h` : telemetry[1].value },
    telemetry[2],
    telemetry[3],
  ];
  return (
    <section className="glass rounded-xl p-4">
      <h3 className="text-2xl font-semibold">Telemetria em Tempo Real</h3>
      <p className="mt-1 text-sm font-semibold text-slate-200">{lead?.name ?? "TRATOR JOHN DEERE 8R 410"}</p>
      <p className="mb-3 text-xs text-slate-400">Ultima atualizacao: {live?.meta.updatedAt ? new Date(live.meta.updatedAt).toLocaleString("pt-BR") : "agora"}</p>
      <div className="grid grid-cols-2 gap-3">
        {resolved.map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap];
          return (
            <article key={item.label} className="rounded-xl border border-slate-800 bg-slate-950/35 p-3">
              <div className="mb-2 flex items-center justify-between"><Icon size={16} className="text-lime-300" /><span className="text-3xl font-bold md:text-2xl">{item.value}</span></div>
              <p className="mb-2 text-xs text-slate-300">{item.label}</p>
              <div className="h-1.5 rounded-full bg-slate-800"><div className="h-1.5 rounded-full bg-lime-500" style={{ width: `${item.progress}%` }} /></div>
            </article>
          );
        })}
      </div>
      <button className="mt-3 text-sm font-semibold text-lime-400">Ver detalhes da maquina ?</button>
    </section>
  );
}
