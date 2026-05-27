import { kpis } from "@/lib/mockData";
import { iconMap } from "./iconMap";

export function KpiCards() {
  return (
    <section className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-6">
      {kpis.map((kpi) => {
        const Icon = iconMap[kpi.icon as keyof typeof iconMap];
        return (
          <article key={kpi.label} className="glass rounded-xl p-4">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-wider text-slate-400">{kpi.label}</p>
              <Icon className="text-lime-400" size={19} />
            </div>
            <p className="text-4xl font-bold leading-tight md:text-3xl">{kpi.value}</p>
            <p className={`mt-1 text-xs ${kpi.trend === "up" ? "text-lime-400" : "text-red-400"}`}>{kpi.delta}</p>
          </article>
        );
      })}
    </section>
  );
}
