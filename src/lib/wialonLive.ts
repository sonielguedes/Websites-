export type LiveUnit = {
  unit_id: number;
  name: string;
  lat: number;
  lng: number;
  speed: number;
  status: string;
  position_at: string | null;
  synced_at: string;
};

export type LiveSnapshot = {
  ok: boolean;
  source: "wialon" | "supabase";
  units: LiveUnit[];
  meta: {
    total: number;
    online: number;
    updatedAt: string | null;
    syncStatus: string;
  };
};

export function deriveStatusBySpeed(speed: number) {
  if (speed <= 0) return "parado";
  if (speed < 4) return "manobra";
  if (speed < 12) return "deslocamento";
  return "produtivo";
}
