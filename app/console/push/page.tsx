import { Responsive } from "@/components/Responsive";
import SqCPushM from "@/screens/SqCPushM";
import SqCPushD from "@/screens/SqCPushD";

export default function Page() {
  return <Responsive m={<SqCPushM />} d={<SqCPushD />} />;
}
