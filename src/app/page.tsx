import { AlertsPanel } from "@/components/dashboard/AlertsPanel";
import { JourneysTable } from "@/components/dashboard/JourneysTable";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { OperationalMap } from "@/components/dashboard/OperationalMap";
import { RecentActivities } from "@/components/dashboard/RecentActivities";
import { TelemetryPanel } from "@/components/dashboard/TelemetryPanel";

export default function Home() {
  return (
    <>
      <section><h2 className="text-4xl font-bold">Dashboard Geral</h2><p className="text-slate-400">Visao completa da operacao em tempo real</p></section>
      <KpiCards />
      <section className="grid grid-cols-1 gap-3 2xl:grid-cols-12">
        <div className="2xl:col-span-6"><OperationalMap /></div>
        <div className="2xl:col-span-3"><RecentActivities /></div>
        <div className="2xl:col-span-3"><TelemetryPanel /></div>
      </section>
      <section className="grid grid-cols-1 gap-3 2xl:grid-cols-12">
        <div className="2xl:col-span-9"><JourneysTable /></div>
        <div className="2xl:col-span-3"><AlertsPanel /></div>
      </section>
    </>
  );
}

