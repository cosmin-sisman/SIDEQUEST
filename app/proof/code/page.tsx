import { Responsive } from "@/components/Responsive";
import SqPCodeM from "@/screens/SqPCodeM";
import SqPCodeD from "@/screens/SqPCodeD";

export default function Page() {
  return <Responsive m={<SqPCodeM />} d={<SqPCodeD />} />;
}
