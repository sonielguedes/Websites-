"use client";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { mapConfig, mapMachines } from "@/lib/mockData";
import { useWialonLive } from "@/hooks/useWialonLive";

const tones = { produtivo: "#74d64f", manobra: "#facc15", deslocamento: "#3b82f6", parado: "#ef4444", offline: "#94a3b8" };
const dotIcon = (color: string) => L.divIcon({ html: `<span style="display:block;width:14px;height:14px;border-radius:999px;background:${color};border:1px solid #fff4;box-shadow:0 0 10px ${color}99"></span>`, className: "", iconSize: [14, 14] });

export function OperationalMapClient() {
  const live = useWialonLive();
  const safeStatus = (value: string): keyof typeof tones =>
    value in tones ? (value as keyof typeof tones) : "offline";
  const machines = live?.units?.length
    ? live.units.map((u) => ({ id: String(u.unit_id), name: u.name, lat: u.lat, lng: u.lng, status: safeStatus(u.status) }))
    : mapMachines;

  return (
    <>
      <div className="h-80 overflow-hidden rounded-xl border border-slate-800">
        <MapContainer center={mapConfig.center} zoom={mapConfig.zoom} scrollWheelZoom className="h-full w-full">
          <TileLayer attribution='&copy; Esri & OpenStreetMap contributors' url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" />
          {machines.map((m) => <Marker key={m.id} position={[m.lat, m.lng]} icon={dotIcon(tones[m.status])}><Popup>{m.name} - {m.status}</Popup></Marker>)}
        </MapContainer>
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-300">{Object.keys(tones).map((status) => <span key={status} className="flex items-center gap-2 rounded-md bg-slate-900/50 px-2 py-1"><i className="h-2.5 w-2.5 rounded-full" style={{ background: tones[status as keyof typeof tones] }} />{status}</span>)}</div>
    </>
  );
}
