import { HeaderBar } from "@/components/dashboard/HeaderBar";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { StatusFooter } from "@/components/dashboard/StatusFooter";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen">
      <Sidebar />
      <div className="w-full p-4 xl:p-5">
        <div className="mx-auto max-w-[1540px] space-y-3">
          <HeaderBar />
          {children}
          <StatusFooter />
        </div>
      </div>
    </main>
  );
}
