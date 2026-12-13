import { Responsive } from "@/components/Responsive";
import SqCModerationM from "@/screens/SqCModerationM";
import SqCModerationD from "@/screens/SqCModerationD";

export default function Page() {
  return <Responsive m={<SqCModerationM />} d={<SqCModerationD />} />;
}
