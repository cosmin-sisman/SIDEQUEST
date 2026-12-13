import { Responsive } from "@/components/Responsive";
import SqPLiveM from "@/screens/SqPLiveM";
import SqPLiveD from "@/screens/SqPLiveD";

export default function Page() {
  return <Responsive m={<SqPLiveM />} d={<SqPLiveD />} />;
}
