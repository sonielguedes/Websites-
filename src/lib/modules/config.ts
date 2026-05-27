export const moduleConfig = {
  apontamentos: { title: "Apontamentos" },
  assinaturas: { title: "Assinaturas" },
  auditoria: { title: "Auditoria" },
  "centros-custo": { title: "Centros de Custo" },
  checklist: { title: "Checklist" },
  configuracoes: { title: "Configuracoes" },
  custos: { title: "Custos" },
  fazendas: { title: "Fazendas" },
  "horas-trabalhadas": { title: "Horas Trabalhadas" },
  implementos: { title: "Implementos" },
  integracoes: { title: "Integracoes" },
  jornadas: { title: "Jornadas" },
  "mapa-operacional": { title: "Mapa Operacional" },
  maquinas: { title: "Maquinas" },
  ocorrencias: { title: "Ocorrencias" },
  operadores: { title: "Operadores" },
  permissoes: { title: "Permissoes" },
  produtividade: { title: "Produtividade" },
  relatorios: { title: "Relatorios" },
  talhoes: { title: "Talhoes" },
  "tempo-parado": { title: "Tempo Parado" },
  usuarios: { title: "Usuarios" },
} as const;

export type ModuleSlug = keyof typeof moduleConfig;

export const moduleSlugs = Object.keys(moduleConfig) as ModuleSlug[];

export function isModuleSlug(value: string): value is ModuleSlug {
  return moduleSlugs.includes(value as ModuleSlug);
}
