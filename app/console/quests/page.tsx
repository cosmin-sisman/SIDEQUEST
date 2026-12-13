import { Responsive } from "@/components/Responsive";
import SqCQuestsM from "@/screens/SqCQuestsM";
import SqCQuestsD from "@/screens/SqCQuestsD";

export default function Page() {
  return <Responsive m={<SqCQuestsM />} d={<SqCQuestsD />} />;
}
