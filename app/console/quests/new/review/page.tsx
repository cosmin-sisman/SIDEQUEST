import { Responsive } from "@/components/Responsive";
import SqQB5M from "@/screens/SqQB5M";
import SqQB5D from "@/screens/SqQB5D";

export default function Page() {
  return <Responsive m={<SqQB5M />} d={<SqQB5D />} />;
}
