import { Responsive } from "@/components/Responsive";
import SqPQrM from "@/screens/SqPQrM";
import SqPQrD from "@/screens/SqPQrD";

export default function Page() {
  return <Responsive m={<SqPQrM />} d={<SqPQrD />} />;
}
