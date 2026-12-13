import { Responsive } from "@/components/Responsive";
import SqProfileM from "@/screens/SqProfileM";
import SqProfileD from "@/screens/SqProfileD";

export default function Page() {
  return <Responsive m={<SqProfileM />} d={<SqProfileD />} />;
}
