import type { WialonUnit } from "@/services/wialonClient";

const statusPool = ["produtivo", "manobra", "deslocamento", "parado", "offline"] as const;

export function mapUnitsToDashboard(units: WialonUnit[]) {
  return units.slice(0, 120).map((unit, idx) => ({
    id: String(unit.id),
    name: unit.nm,
    lat: unit.pos?.y ?? -21.975,
    lng: unit.pos?.x ?? -47.882,
    status: statusPool[idx % statusPool.length],
  }));
}
