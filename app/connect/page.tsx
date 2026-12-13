import { Responsive } from "@/components/Responsive";
import SqConnectM from "@/screens/SqConnectM";
import SqConnectD from "@/screens/SqConnectD";

export default function Page() {
  return <Responsive m={<SqConnectM />} d={<SqConnectD />} />;
}
