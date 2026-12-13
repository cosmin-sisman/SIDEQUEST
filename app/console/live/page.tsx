import { Responsive } from "@/components/Responsive";
import SqCLiveM from "@/screens/SqCLiveM";
import SqCLiveD from "@/screens/SqCLiveD";

export default function Page() {
  return <Responsive m={<SqCLiveM />} d={<SqCLiveD />} />;
}
