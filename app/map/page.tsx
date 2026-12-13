import { Responsive } from "@/components/Responsive";
import SqMapM from "@/screens/SqMapM";
import SqMapD from "@/screens/SqMapD";

export default function Page() {
  return <Responsive m={<SqMapM />} d={<SqMapD />} />;
}
