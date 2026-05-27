import { journeys } from "@/lib/mockData";

const toneClass = { green: "bg-lime-500/15 text-lime-300", yellow: "bg-amber-500/15 text-amber-300", blue: "bg-blue-500/15 text-blue-300" };

export function JourneysTable() {
  return (
    <section className="glass rounded-xl p-3">
      <div className="mb-2 flex items-center justify-between"><h3 className="text-[27px] font-semibold leading-tight">Jornadas em Andamento</h3><button className="rounded-md border border-slate-700 px-2 py-1 text-[11px]">Ver todas</button></div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[920px] text-[12px]">
          <thead className="text-left text-slate-400"><tr><th className="py-2">Maquina</th><th>Operador</th><th>Fazenda</th><th>Talhao</th><th>Inicio</th><th>Horimetro Inicial</th><th>Status</th><th>Progresso</th></tr></thead>
          <tbody>{journeys.map((j) => <tr key={`${j.machine}-${j.operator}`} className="border-t border-slate-800"><td className="py-2.5">{j.machine}</td><td>{j.operator}</td><td>{j.farm}</td><td>{j.field}</td><td>{j.start}</td><td>{j.meter}</td><td><span className={`rounded-full px-2.5 py-1 text-[11px] ${toneClass[j.tone]}`}>{j.status}</span></td><td><div className="flex items-center gap-2"><div className="h-1.5 w-20 rounded-full bg-slate-800"><div className="h-1.5 rounded-full bg-lime-500" style={{ width: `${j.progress}%` }} /></div>{j.progress}%</div></td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}
