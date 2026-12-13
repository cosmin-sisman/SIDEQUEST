import { Responsive } from "@/components/Responsive";
import SqPDropM from "@/screens/SqPDropM";
import SqPDropD from "@/screens/SqPDropD";

export default function Page() {
  return <Responsive m={<SqPDropM />} d={<SqPDropD />} />;
}
