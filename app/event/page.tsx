import { Responsive } from "@/components/Responsive";
import SqEventM from "@/screens/SqEventM";
import SqEventD from "@/screens/SqEventD";

export default function Page() {
  return <Responsive m={<SqEventM />} d={<SqEventD />} />;
}
