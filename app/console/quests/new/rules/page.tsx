import { Responsive } from "@/components/Responsive";
import SqQB4M from "@/screens/SqQB4M";
import SqQB4D from "@/screens/SqQB4D";

export default function Page() {
  return <Responsive m={<SqQB4M />} d={<SqQB4D />} />;
}
