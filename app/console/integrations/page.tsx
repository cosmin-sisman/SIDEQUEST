import { Responsive } from "@/components/Responsive";
import SqCIntegrationsM from "@/screens/SqCIntegrationsM";
import SqCIntegrationsD from "@/screens/SqCIntegrationsD";

export default function Page() {
  return <Responsive m={<SqCIntegrationsM />} d={<SqCIntegrationsD />} />;
}
