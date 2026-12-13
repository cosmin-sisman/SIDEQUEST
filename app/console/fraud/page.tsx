import { Responsive } from "@/components/Responsive";
import SqCFraudM from "@/screens/SqCFraudM";
import SqCFraudD from "@/screens/SqCFraudD";

export default function Page() {
  return <Responsive m={<SqCFraudM />} d={<SqCFraudD />} />;
}
