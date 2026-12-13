import { Responsive } from "@/components/Responsive";
import SqSuccessM from "@/screens/SqSuccessM";
import SqSuccessD from "@/screens/SqSuccessD";

export default function Page() {
  return <Responsive m={<SqSuccessM />} d={<SqSuccessD />} />;
}
