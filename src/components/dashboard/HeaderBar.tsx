import { Bell, Filter, Calendar, Search, Moon, RefreshCcw, Menu, CircleUserRound } from "lucide-react";

export function HeaderBar() {
  return (
    <header className="glass rounded-xl border-slate-800 px-4 py-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button className="rounded-md border border-slate-700 p-2 text-slate-200"><Menu size={18} /></button>
          <div className="relative w-full max-w-3xl">
            <Search className="absolute left-3 top-2.5 text-slate-500" size={15} />
            <input className="h-9 w-full rounded-lg border border-slate-800 bg-slate-950/50 pl-9 pr-3 text-xs text-slate-200 outline-none" placeholder="Buscar maquinas, operadores, fazendas, talhoes..." />
          </div>
        </div>
        <div className="flex items-center gap-3 text-slate-300">
          <Bell size={16} /><RefreshCcw size={16} /><Moon size={16} />
          <div className="h-7 w-px bg-slate-700" />
          <div className="flex items-center gap-2 rounded-lg border border-slate-700 px-2 py-1.5">
            <CircleUserRound size={18} className="text-lime-300" />
            <div className="text-[11px] leading-tight"><p className="font-semibold">Administrador</p><p className="text-slate-400">Matricula: 10001</p></div>
          </div>
        </div>
      </div>
      <div className="mt-3 flex justify-end gap-2">
        <button className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950/50 px-3 py-1.5 text-xs"><Calendar size={14} />19/05/2025 - 19/05/2025</button>
        <button className="flex items-center gap-2 rounded-lg bg-lime-800/80 px-3 py-1.5 text-xs font-semibold text-lime-100"><Filter size={14} />Filtros</button>
      </div>
    </header>
  );
}
