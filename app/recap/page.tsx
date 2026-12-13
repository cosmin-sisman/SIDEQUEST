import { Responsive } from "@/components/Responsive";
import SqRecapM from "@/screens/SqRecapM";
import SqRecapD from "@/screens/SqRecapD";

export default function Page() {
  return <Responsive m={<SqRecapM />} d={<SqRecapD />} />;
}
