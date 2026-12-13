import { Responsive } from "@/components/Responsive";
import SqQB2M from "@/screens/SqQB2M";
import SqQB2D from "@/screens/SqQB2D";

export default function Page() {
  return <Responsive m={<SqQB2M />} d={<SqQB2D />} />;
}
