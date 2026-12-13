import { Responsive } from "@/components/Responsive";
import SqBlockedM from "@/screens/SqBlockedM";
import SqBlockedD from "@/screens/SqBlockedD";

export default function Page() {
  return <Responsive m={<SqBlockedM />} d={<SqBlockedD />} />;
}
