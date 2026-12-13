import { Responsive } from "@/components/Responsive";
import SqPListenM from "@/screens/SqPListenM";
import SqPListenD from "@/screens/SqPListenD";

export default function Page() {
  return <Responsive m={<SqPListenM />} d={<SqPListenD />} />;
}
