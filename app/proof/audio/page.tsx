import { Responsive } from "@/components/Responsive";
import SqPAudioM from "@/screens/SqPAudioM";
import SqPAudioD from "@/screens/SqPAudioD";

export default function Page() {
  return <Responsive m={<SqPAudioM />} d={<SqPAudioD />} />;
}
