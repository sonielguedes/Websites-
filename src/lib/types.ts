export type MenuItem = {
  label: string;
  icon: string;
  href: string;
  active?: boolean;
};

export type MenuCategory = { title: string; items: MenuItem[] };
export type Kpi = { label: string; value: string; delta: string; trend: "up" | "down"; icon: string };
export type MapMachine = { id: string; name: string; lat: number; lng: number; status: "produtivo" | "manobra" | "deslocamento" | "parado" | "offline" };
export type Activity = { machine: string; detail: string; status: string; time: string; statusTone: "green" | "yellow" | "blue" | "red" };
export type TelemetryItem = { label: string; value: string; icon: string; progress: number };
export type Journey = { machine: string; operator: string; farm: string; field: string; start: string; meter: string; status: string; progress: number; tone: "green" | "yellow" | "blue" };
export type AlertItem = { title: string; machine: string; time: string; tone: "red" | "yellow" | "blue" };
export type FooterStatus = { label: string; value: string; tone: "green" | "blue" | "neutral" };
