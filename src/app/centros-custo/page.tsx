import { moduleConfig } from "@/lib/modules/config";
import { ModuleCrudPage } from "@/components/modules/ModuleCrudPage";

export default function Page() {
  return <ModuleCrudPage module="centros-custo" title={moduleConfig["centros-custo"].title} />;
}

