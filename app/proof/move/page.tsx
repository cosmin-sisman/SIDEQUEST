import { Responsive } from "@/components/Responsive";
import SqPMoveM from "@/screens/SqPMoveM";
import SqPMoveD from "@/screens/SqPMoveD";

export default function Page() {
  return <Responsive m={<SqPMoveM />} d={<SqPMoveD />} />;
}
