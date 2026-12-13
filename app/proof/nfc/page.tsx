import { Responsive } from "@/components/Responsive";
import SqPNfcM from "@/screens/SqPNfcM";
import SqPNfcD from "@/screens/SqPNfcD";

export default function Page() {
  return <Responsive m={<SqPNfcM />} d={<SqPNfcD />} />;
}
