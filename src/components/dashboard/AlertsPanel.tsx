import { alerts } from "@/lib/mockData";

const toneClass = { red: "bg-red-500", yellow: "bg-amber-400", blue: "bg-blue-500" };

export function AlertsPanel() {
  return (
    <section className="glass rounded-xl p-3">
      <div className="mb-2 flex items-center justify-between"><h3 className="text-[27px] font-semibold leading-tight">Alertas e Ocorrencias</h3><button className="rounded-md border border-slate-700 px-2 py-1 text-[11px]">Ver todas</button></div>
      <div className="space-y-2">
        {alerts.map((alert) => (
          <article key={`${alert.title}-${alert.time}`} className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-950/25 p-2.5">
            <span className={`mt-1 h-2.5 w-2.5 rounded-full ${toneClass[alert.tone]}`} />
            <div className="flex-1"><p className="text-[13px] font-semibold">{alert.title}</p><p className="text-xs text-slate-400">{alert.machine}</p></div>
            <span className="text-xs text-slate-400">{alert.time}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
