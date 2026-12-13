import { Responsive } from "@/components/Responsive";
import SqAHomeM from "@/screens/SqAHomeM";
import SqAHomeD from "@/screens/SqAHomeD";

export default function Page() {
  return <Responsive m={<SqAHomeM />} d={<SqAHomeD />} />;
}
