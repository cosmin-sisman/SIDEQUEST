import { Responsive } from "@/components/Responsive";
import SqCIntegrationsM from "@/screens/SqCIntegrationsM";
import SqCIntegrationsD from "@/screens/SqCIntegrationsD";
import { loadIntegrations } from "@/features/console-b/queries";

export default async function Page() {
  const data = await loadIntegrations();
  return <Responsive m={<SqCIntegrationsM {...data} />} d={<SqCIntegrationsD {...data} />} />;
}
