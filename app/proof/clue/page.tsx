import { Responsive } from "@/components/Responsive";
import SqPClueM from "@/screens/SqPClueM";
import SqPClueD from "@/screens/SqPClueD";

export default function Page() {
  return <Responsive m={<SqPClueM />} d={<SqPClueD />} />;
}
