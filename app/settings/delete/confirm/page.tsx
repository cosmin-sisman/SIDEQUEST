import { Responsive } from "@/components/Responsive";
import SqDelete2M from "@/screens/SqDelete2M";
import SqDelete2D from "@/screens/SqDelete2D";

export default function Page() {
  return <Responsive m={<SqDelete2M />} d={<SqDelete2D />} />;
}
