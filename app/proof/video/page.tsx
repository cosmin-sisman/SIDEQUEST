import { Responsive } from "@/components/Responsive";
import SqPVideoM from "@/screens/SqPVideoM";
import SqPVideoD from "@/screens/SqPVideoD";

export default function Page() {
  return <Responsive m={<SqPVideoM />} d={<SqPVideoD />} />;
}
