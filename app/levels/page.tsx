import { Responsive } from "@/components/Responsive";
import SqLevelsM from "@/screens/SqLevelsM";
import SqLevelsD from "@/screens/SqLevelsD";

export default function Page() {
  return <Responsive m={<SqLevelsM />} d={<SqLevelsD />} />;
}
