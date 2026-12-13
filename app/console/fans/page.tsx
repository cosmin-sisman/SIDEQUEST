import { Responsive } from "@/components/Responsive";
import SqCFansM from "@/screens/SqCFansM";
import SqCFansD from "@/screens/SqCFansD";

export default function Page() {
  return <Responsive m={<SqCFansM />} d={<SqCFansD />} />;
}
