import { Responsive } from "@/components/Responsive";
import SqQB3M from "@/screens/SqQB3M";
import SqQB3D from "@/screens/SqQB3D";

export default function Page() {
  return <Responsive m={<SqQB3M />} d={<SqQB3D />} />;
}
