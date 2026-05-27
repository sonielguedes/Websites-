import { moduleConfig } from "@/lib/modules/config";
import { ModuleCrudPage } from "@/components/modules/ModuleCrudPage";

export default function Page() {
  return <ModuleCrudPage module="ocorrencias" title={moduleConfig["ocorrencias"].title} />;
}

