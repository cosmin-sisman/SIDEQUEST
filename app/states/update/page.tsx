import { Responsive } from "@/components/Responsive";
import SqUpdateM from "@/screens/SqUpdateM";
import SqUpdateD from "@/screens/SqUpdateD";

export default function Page() {
  return <Responsive m={<SqUpdateM />} d={<SqUpdateD />} />;
}
