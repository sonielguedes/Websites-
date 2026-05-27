"use client";

import dynamic from "next/dynamic";

const OperationalMapClient = dynamic(() => import("./OperationalMapClient").then((m) => m.OperationalMapClient), { ssr: false });

export function OperationalMap() {
  return (
    <section className="glass rounded-2xl p-4">
      <h3 className="mb-3 text-2xl font-semibold">Mapa Operacional</h3>
      <OperationalMapClient />
    </section>
  );
}
