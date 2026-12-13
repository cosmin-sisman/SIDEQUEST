import { Responsive } from "@/components/Responsive";
import SqBBuilderM from "@/screens/SqBBuilderM";
import SqBBuilderD from "@/screens/SqBBuilderD";

export default function Page() {
  return <Responsive m={<SqBBuilderM />} d={<SqBBuilderD />} />;
}
