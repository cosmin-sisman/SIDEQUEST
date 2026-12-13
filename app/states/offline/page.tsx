import { Responsive } from "@/components/Responsive";
import SqOfflineM from "@/screens/SqOfflineM";
import SqOfflineD from "@/screens/SqOfflineD";

export default function Page() {
  return <Responsive m={<SqOfflineM />} d={<SqOfflineD />} />;
}
