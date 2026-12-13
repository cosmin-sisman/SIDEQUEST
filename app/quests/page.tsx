import { Responsive } from "@/components/Responsive";
import SqQuestsM from "@/screens/SqQuestsM";
import SqQuestsD from "@/screens/SqQuestsD";

export default function Page() {
  return <Responsive m={<SqQuestsM />} d={<SqQuestsD />} />;
}
