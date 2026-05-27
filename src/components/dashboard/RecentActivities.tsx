import { activities } from "@/lib/mockData";

const toneClass = { green: "text-lime-400", yellow: "text-amber-400", blue: "text-blue-400", red: "text-red-400" };

export function RecentActivities() {
  return (
    <section className="glass h-full rounded-xl p-3">
      <div className="mb-2 flex items-center justify-between"><h3 className="text-[27px] font-semibold leading-tight">Atividades Recentes</h3><button className="rounded-md border border-slate-700 px-2 py-1 text-[11px]">Ver todas</button></div>
      <div className="space-y-1.5">
        {activities.map((item) => (
          <article key={`${item.machine}-${item.time}`} className="rounded-lg border border-slate-800 bg-slate-950/25 p-2.5">
            <div className="flex justify-between"><p className="text-[13px] font-semibold">{item.machine}</p><span className="text-xs text-slate-400">{item.time}</span></div>
            <p className="text-xs text-slate-400">{item.detail}</p>
            <p className={`text-xs ${toneClass[item.statusTone]}`}>{item.status}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
