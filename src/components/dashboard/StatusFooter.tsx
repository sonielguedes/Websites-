import { footerStatus } from "@/lib/mockData";

const toneClass = { green: "text-lime-400", blue: "text-blue-400", neutral: "text-slate-300" };

export function StatusFooter() {
  return (
    <footer className="glass rounded-2xl p-4">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {footerStatus.map((item) => (
          <div key={item.label}>
            <p className="text-sm text-slate-400">{item.label}</p>
            <p className={`text-lg font-semibold ${toneClass[item.tone]}`}>{item.value}</p>
          </div>
        ))}
      </div>
    </footer>
  );
}