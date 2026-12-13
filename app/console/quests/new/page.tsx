import { Responsive } from "@/components/Responsive";
import SqQB1M from "@/screens/SqQB1M";
import SqQB1D from "@/screens/SqQB1D";

export default function Page() {
  return <Responsive m={<SqQB1M />} d={<SqQB1D />} />;
}
