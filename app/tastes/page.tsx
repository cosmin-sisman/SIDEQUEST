import { Responsive } from "@/components/Responsive";
import SqTastesM from "@/screens/SqTastesM";
import SqTastesD from "@/screens/SqTastesD";

export default function Page() {
  return <Responsive m={<SqTastesM />} d={<SqTastesD />} />;
}
