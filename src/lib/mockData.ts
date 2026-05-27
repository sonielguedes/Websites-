import type {
  Activity,
  AlertItem,
  FooterStatus,
  Journey,
  Kpi,
  MenuCategory,
  TelemetryItem,
} from "@/lib/types";

export const menuCategories: MenuCategory[] = [
  {
    title: "Principal",
    items: [
      { label: "Dashboard", icon: "layout", href: "/" },
      { label: "Mapa Operacional", icon: "map", href: "/mapa-operacional" },
      { label: "Jornadas", icon: "clock", href: "/jornadas" },
      { label: "Apontamentos", icon: "clipboard", href: "/apontamentos" },
      { label: "Ocorrencias", icon: "alert", href: "/ocorrencias" },
      { label: "Checklist", icon: "check", href: "/checklist" },
      { label: "Assinaturas", icon: "signature", href: "/assinaturas" }
    ]
  },
  {
    title: "Gestao",
    items: [
      { label: "Maquinas", icon: "tractor", href: "/maquinas" },
      { label: "Implementos", icon: "wrench", href: "/implementos" },
      { label: "Operadores", icon: "users", href: "/operadores" },
      { label: "Fazendas", icon: "building", href: "/fazendas" },
      { label: "Talhoes", icon: "grid", href: "/talhoes" },
      { label: "Centros de Custo", icon: "wallet", href: "/centros-custo" }
    ]
  },
  {
    title: "Relatorios",
    items: [
      { label: "Relatorios", icon: "file", href: "/relatorios" },
      { label: "Produtividade", icon: "chart", href: "/produtividade" },
      { label: "Custos", icon: "coins", href: "/custos" },
      { label: "Horas Trabalhadas", icon: "timer", href: "/horas-trabalhadas" },
      { label: "Tempo Parado", icon: "pause", href: "/tempo-parado" }
    ]
  },
  {
    title: "Configuracoes",
    items: [
      { label: "Usuarios", icon: "user", href: "/usuarios" },
      { label: "Permissoes", icon: "shield", href: "/permissoes" },
      { label: "Configuracoes", icon: "settings", href: "/configuracoes" },
      { label: "Integracoes", icon: "plug", href: "/integracoes" },
      { label: "Auditoria", icon: "scan", href: "/auditoria" }
    ]
  }
];

export const kpis: Kpi[] = [
  { label: "Maquinas Ativas", value: "28", delta: "+12% vs ontem", trend: "up", icon: "tractor" },
  { label: "Jornadas Abertas", value: "46", delta: "+8% vs ontem", trend: "up", icon: "calendar" },
  { label: "Horas Trabalhadas", value: "352h 20m", delta: "+15% vs ontem", trend: "up", icon: "timer" },
  { label: "Produtividade Media", value: "78%", delta: "+6% vs ontem", trend: "up", icon: "leaf" },
  { label: "Tempo Parado", value: "45h 30m", delta: "-8% vs ontem", trend: "down", icon: "pause" },
  { label: "Consumo Medio", value: "18,6 L/ha", delta: "-5% vs ontem", trend: "up", icon: "fuel" }
];

export const mapConfig = { center: [-21.975, -47.882] as [number, number], zoom: 12 };

export const mapMachines = [
  { id: "M1", name: "TRATOR JOHN DEERE 8R 410", lat: -21.96, lng: -47.9, status: "produtivo" as const },
  { id: "M2", name: "COLHEITADEIRA S770", lat: -21.99, lng: -47.86, status: "manobra" as const },
  { id: "M3", name: "CAMINHAO 15", lat: -21.98, lng: -47.84, status: "deslocamento" as const },
  { id: "M4", name: "PULVERIZADOR 4730", lat: -21.95, lng: -47.87, status: "produtivo" as const },
  { id: "M5", name: "TRATOR 7R 290", lat: -22.01, lng: -47.91, status: "parado" as const },
  { id: "M6", name: "IMPLEMENTO X12", lat: -22.02, lng: -47.85, status: "offline" as const }
];

export const activities: Activity[] = [
  { machine: "TRATOR JOHN DEERE 8R 410", detail: "Plantio - Talhao 12A - Santa Clara", status: "Produtivo", time: "07:30", statusTone: "green" },
  { machine: "COLHEITADEIRA S770", detail: "Colheita - Talhao 08B - Santa Clara", status: "Produtivo", time: "07:15", statusTone: "green" },
  { machine: "CAMINHAO 15", detail: "Transbordo - Talhao 05 - Santa Clara", status: "Deslocamento", time: "07:10", statusTone: "yellow" },
  { machine: "PULVERIZADOR 4730", detail: "Pulverizacao - Talhao 03 - Santa Clara", status: "Produtivo", time: "07:05", statusTone: "green" },
  { machine: "TRATOR 7R 290", detail: "Gradagem - Talhao 03 - Santa Clara", status: "Manobra", time: "06:55", statusTone: "yellow" }
];

export const telemetry: TelemetryItem[] = [
  { label: "RPM", value: "1.850 rpm", icon: "gauge", progress: 74 },
  { label: "Velocidade", value: "7,8 km/h", icon: "route", progress: 58 },
  { label: "Combustivel", value: "62%", icon: "fuel", progress: 62 },
  { label: "Horimetro", value: "3.222,4 h", icon: "hourglass", progress: 82 }
];

export const journeys: Journey[] = [
  { machine: "TRATOR JOHN DEERE 8R 410", operator: "Carlos Mendes", farm: "Santa Clara", field: "Talhao 12A", start: "07:30", meter: "3.214,7 h", status: "Produtivo", progress: 65, tone: "green" },
  { machine: "COLHEITADEIRA S770", operator: "Joao Silva", farm: "Santa Clara", field: "Talhao 08B", start: "07:15", meter: "1.258,4 h", status: "Produtivo", progress: 72, tone: "green" },
  { machine: "PULVERIZADOR 4730", operator: "Marcos Paulo", farm: "Santa Clara", field: "Talhao 03", start: "07:05", meter: "2.156,2 h", status: "Produtivo", progress: 48, tone: "green" },
  { machine: "CAMINHAO 15", operator: "Pedro Santos", farm: "Santa Clara", field: "Talhao 05", start: "07:10", meter: "856,7 km", status: "Deslocamento", progress: 30, tone: "blue" },
  { machine: "TRATOR 7R 290", operator: "Jose Oliveira", farm: "Santa Clara", field: "Talhao 03", start: "06:55", meter: "2.987,1 h", status: "Manobra", progress: 20, tone: "yellow" }
];

export const alerts: AlertItem[] = [
  { title: "Quebra de mangueira hidraulica", machine: "TRATOR JOHN DEERE 8R 410 - Talhao 12A", time: "10:15", tone: "red" },
  { title: "Manutencao preventiva", machine: "PULVERIZADOR 4730 - Talhao 03", time: "09:30", tone: "yellow" },
  { title: "Abastecimento realizado", machine: "CAMINHAO 15 - Posto Faz. Santa Clara", time: "08:45", tone: "blue" },
  { title: "Temperatura do motor elevada", machine: "COLHEITADEIRA S770 - Talhao 08B", time: "08:20", tone: "red" }
];

export const footerStatus: FooterStatus[] = [
  { label: "Sincronizacao", value: "Sincronizado ha 2 min", tone: "green" },
  { label: "MQTT", value: "Conectado", tone: "green" },
  { label: "Dispositivos Online", value: "28 de 32", tone: "blue" },
  { label: "Armazenamento", value: "45% utilizado", tone: "neutral" }
];
