import { Responsive } from "@/components/Responsive";
import SqDelete1M from "@/screens/SqDelete1M";
import SqDelete1D from "@/screens/SqDelete1D";

export default function Page() {
  return <Responsive m={<SqDelete1M />} d={<SqDelete1D />} />;
}
