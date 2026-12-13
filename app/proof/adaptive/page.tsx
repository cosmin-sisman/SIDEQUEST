import { Responsive } from "@/components/Responsive";
import SqPAdaptiveM from "@/screens/SqPAdaptiveM";
import SqPAdaptiveD from "@/screens/SqPAdaptiveD";

export default function Page() {
  return <Responsive m={<SqPAdaptiveM />} d={<SqPAdaptiveD />} />;
}
