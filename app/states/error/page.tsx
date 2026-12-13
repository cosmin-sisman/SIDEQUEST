import { Responsive } from "@/components/Responsive";
import SqErrorM from "@/screens/SqErrorM";
import SqErrorD from "@/screens/SqErrorD";

export default function Page() {
  return <Responsive m={<SqErrorM />} d={<SqErrorD />} />;
}
