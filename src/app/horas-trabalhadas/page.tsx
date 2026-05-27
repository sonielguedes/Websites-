import { moduleConfig } from "@/lib/modules/config";
import { ModuleCrudPage } from "@/components/modules/ModuleCrudPage";

export default function Page() {
  return <ModuleCrudPage module="horas-trabalhadas" title={moduleConfig["horas-trabalhadas"].title} />;
}

