type ModulePageProps = {
  title: string;
  description: string;
  primaryAction: string;
  secondaryAction: string;
};

export function ModulePage({ title, description, primaryAction, secondaryAction }: ModulePageProps) {
  return (
    <section className="space-y-3">
      <header className="glass rounded-xl p-4">
        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="mt-1 text-sm text-slate-400">{description}</p>
        <div className="mt-3 flex gap-2">
          <button className="rounded-lg bg-lime-700/80 px-3 py-1.5 text-xs font-semibold text-white">{primaryAction}</button>
          <button className="rounded-lg border border-slate-700 bg-slate-950/40 px-3 py-1.5 text-xs">{secondaryAction}</button>
        </div>
      </header>

      <article className="glass rounded-xl p-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-lg font-semibold">Status Operacional</h3>
          <span className="rounded-full bg-lime-500/15 px-2 py-1 text-xs text-lime-300">Ativo</span>
        </div>
        <p className="text-sm text-slate-400">Modulo pronto para integrar dados via Supabase/Wialon/MQTT com filtros, listagem e historico.</p>
      </article>
    </section>
  );
}
