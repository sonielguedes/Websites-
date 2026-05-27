"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuCategories } from "@/lib/mockData";
import { iconMap } from "./iconMap";

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="glass sticky top-0 flex h-screen w-[280px] flex-col rounded-none border-r border-slate-800 p-3">
      <div className="mb-5 border-b border-slate-800 pb-3">
        <h1 className="text-[44px] font-black leading-none text-lime-400">AGROGRID</h1>
        <p className="mt-1 text-[10px] tracking-wide text-slate-400">TECNOLOGIA, TELEMETRIA E INTELIGENCIA OPERACIONAL</p>
      </div>
      <div className="space-y-5 overflow-y-auto pr-1">
        {menuCategories.map((category) => (
          <section key={category.title}>
            <p className="mb-2 text-[10px] uppercase tracking-wider text-slate-500">{category.title}</p>
            <div className="space-y-1">
              {category.items.map((item) => {
                const Icon = iconMap[item.icon as keyof typeof iconMap];
                const active = pathname === item.href;
                return (
                  <Link key={item.label} href={item.href} className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] ${active ? "bg-lime-700/25 text-lime-300" : "text-slate-300 hover:bg-slate-900/40"}`}>
                    <Icon size={14} />{item.label}
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <p className="mt-auto pt-3 text-[11px] text-slate-500">AGROGRID v1.0.0</p>
    </aside>
  );
}
