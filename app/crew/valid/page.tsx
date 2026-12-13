import { Responsive } from "@/components/Responsive";
import SqKValidM from "@/screens/SqKValidM";
import SqKValidD from "@/screens/SqKValidD";

export default function Page() {
  return <Responsive m={<SqKValidM />} d={<SqKValidD />} />;
}
