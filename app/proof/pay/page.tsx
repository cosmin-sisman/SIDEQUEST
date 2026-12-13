import { Responsive } from "@/components/Responsive";
import SqPPayM from "@/screens/SqPPayM";
import SqPPayD from "@/screens/SqPPayD";

export default function Page() {
  return <Responsive m={<SqPPayM />} d={<SqPPayD />} />;
}
