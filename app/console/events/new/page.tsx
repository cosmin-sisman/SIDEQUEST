import { Responsive } from "@/components/Responsive";
import SqCCreateM from "@/screens/SqCCreateM";
import SqCCreateD from "@/screens/SqCCreateD";

export default function Page() {
  return <Responsive m={<SqCCreateM />} d={<SqCCreateD />} />;
}
