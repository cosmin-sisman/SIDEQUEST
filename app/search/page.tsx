import { Responsive } from "@/components/Responsive";
import SqSearchM from "@/screens/SqSearchM";
import SqSearchD from "@/screens/SqSearchD";

export default function Page() {
  return <Responsive m={<SqSearchM />} d={<SqSearchD />} />;
}
