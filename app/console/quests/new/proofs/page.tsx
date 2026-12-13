import { Responsive } from "@/components/Responsive";
import SqQBLibM from "@/screens/SqQBLibM";
import SqQBLibD from "@/screens/SqQBLibD";

export default function Page() {
  return <Responsive m={<SqQBLibM />} d={<SqQBLibD />} />;
}
