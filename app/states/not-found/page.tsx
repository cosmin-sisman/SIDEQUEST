import { Responsive } from "@/components/Responsive";
import SqNotFoundM from "@/screens/SqNotFoundM";
import SqNotFoundD from "@/screens/SqNotFoundD";

export default function Page() {
  return <Responsive m={<SqNotFoundM />} d={<SqNotFoundD />} />;
}
