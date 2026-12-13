import { Responsive } from "@/components/Responsive";
import SqFailedM from "@/screens/SqFailedM";
import SqFailedD from "@/screens/SqFailedD";

export default function Page() {
  return <Responsive m={<SqFailedM />} d={<SqFailedD />} />;
}
