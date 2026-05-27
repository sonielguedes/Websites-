"use client";

import { useEffect, useMemo, useState } from "react";

type Item = { id: string; title: string; description: string; status: string; updated_at: string };

export function ModuleCrudPage({ module, title }: { module: string; title: string }) {
  const [items, setItems] = useState<Item[]>([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({ title: "", description: "", status: "ativo", upsert: false });

  const query = useMemo(() => new URLSearchParams({ page: String(page), pageSize: "10", q, status }).toString(), [page, q, status]);

  async function parseSafeJson(res: Response) {
    const text = await res.text();
    if (!text.trim()) return null;
    try {
      return JSON.parse(text) as Record<string, unknown>;
    } catch {
      return null;
    }
  }

  async function load() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/modules/${module}?${query}`, { cache: "no-store" });
      const json = await parseSafeJson(res);
      if (!res.ok || !json || !json.ok) {
        setError("Falha ao carregar dados do modulo.");
        setItems([]);
        setPages(1);
        return;
      }
      setItems((json.data as Item[]) ?? []);
      const meta = (json.meta as { pages?: number }) ?? {};
      setPages(Math.max(1, meta.pages ?? 1));
    } catch {
      setError("Erro de rede ao carregar dados.");
      setItems([]);
      setPages(1);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [query]);

  async function createItem() {
    if (!form.title.trim()) {
      setError("Informe o Titulo antes de criar.");
      setSuccess("");
      return;
    }
    setError("");
    setSuccess("");
    const res = await fetch(`/api/modules/${module}`, { method: "POST", headers: { "Content-Type": "application/json", "x-source": "dashboard-web" }, body: JSON.stringify(form) });
    const json = await parseSafeJson(res);
    if (res.ok && json?.ok) {
      setForm({ title: "", description: "", status: "ativo", upsert: form.upsert });
      const upserted = Boolean((json as { meta?: { upserted?: boolean } }).meta?.upserted);
      setSuccess(upserted ? "Registro existente atualizado (upsert)." : "Registro criado com sucesso.");
      load();
      return;
    }
    const serverError = typeof json?.error === "string" ? json.error : "";
    setError(serverError || "Falha ao criar registro.");
  }

  async function updateStatus(id: string, nextStatus: string) {
    await fetch(`/api/modules/${module}/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: nextStatus }) });
    load();
  }

  async function removeItem(id: string) {
    await fetch(`/api/modules/${module}/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <section className="space-y-3">
      <header className="glass rounded-xl p-4">
        <h2 className="text-3xl font-bold">{title}</h2>
        <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-4">
          <input className="rounded-lg border border-slate-700 bg-slate-950/40 px-3 py-2 text-sm" placeholder="Titulo" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className="rounded-lg border border-slate-700 bg-slate-950/40 px-3 py-2 text-sm" placeholder="Descricao" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <select className="rounded-lg border border-slate-700 bg-slate-950/40 px-3 py-2 text-sm" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option value="ativo">ativo</option><option value="pendente">pendente</option><option value="inativo">inativo</option></select>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-slate-300">
              <input type="checkbox" checked={form.upsert} onChange={(e) => setForm({ ...form, upsert: e.target.checked })} />
              Atualizar se ja existir
            </label>
            <button onClick={createItem} className="rounded-lg bg-lime-700/80 px-3 py-2 text-sm font-semibold">Criar</button>
          </div>
        </div>
      </header>

      <article className="glass rounded-xl p-4">
        <div className="mb-3 grid grid-cols-1 gap-2 md:grid-cols-4">
          <input className="rounded-lg border border-slate-700 bg-slate-950/40 px-3 py-2 text-sm" placeholder="Buscar..." value={q} onChange={(e) => { setPage(1); setQ(e.target.value); }} />
          <select className="rounded-lg border border-slate-700 bg-slate-950/40 px-3 py-2 text-sm" value={status} onChange={(e) => { setPage(1); setStatus(e.target.value); }}><option value="">todos status</option><option value="ativo">ativo</option><option value="pendente">pendente</option><option value="inativo">inativo</option></select>
        </div>
        {error ? <p className="mb-2 text-sm text-red-300">{error}</p> : null}
        {success ? <p className="mb-2 text-sm text-lime-300">{success}</p> : null}
        <div className="space-y-2">
          {loading ? <p className="text-sm text-slate-400">Carregando...</p> : items.map((item) => (
            <div key={item.id} className="rounded-lg border border-slate-800 bg-slate-950/30 p-3">
              <div className="flex items-start justify-between gap-2">
                <div><p className="text-sm font-semibold">{item.title}</p><p className="text-xs text-slate-400">{item.description}</p><p className="text-[11px] text-slate-500">Atualizado: {new Date(item.updated_at).toLocaleString("pt-BR")}</p></div>
                <div className="flex gap-2">
                  <select className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs" value={item.status} onChange={(e) => updateStatus(item.id, e.target.value)}><option value="ativo">ativo</option><option value="pendente">pendente</option><option value="inativo">inativo</option></select>
                  <button onClick={() => removeItem(item.id)} className="rounded border border-red-800 bg-red-900/30 px-2 py-1 text-xs text-red-300">Excluir</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between text-sm">
          <button disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="rounded border border-slate-700 px-3 py-1 disabled:opacity-50">Anterior</button>
          <span>Pagina {page} de {pages}</span>
          <button disabled={page >= pages} onClick={() => setPage((p) => Math.min(pages, p + 1))} className="rounded border border-slate-700 px-3 py-1 disabled:opacity-50">Proxima</button>
        </div>
      </article>
    </section>
  );
}
