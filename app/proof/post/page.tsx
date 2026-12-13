import { Responsive } from "@/components/Responsive";
import SqPPostM from "@/screens/SqPPostM";
import SqPPostD from "@/screens/SqPPostD";

export default function Page() {
  return <Responsive m={<SqPPostM />} d={<SqPPostD />} />;
}
