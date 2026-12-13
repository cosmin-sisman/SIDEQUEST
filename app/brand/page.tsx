import { Responsive } from "@/components/Responsive";
import SqBHomeM from "@/screens/SqBHomeM";
import SqBHomeD from "@/screens/SqBHomeD";

export default function Page() {
  return <Responsive m={<SqBHomeM />} d={<SqBHomeD />} />;
}
