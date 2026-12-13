import { Responsive } from "@/components/Responsive";
import SqPCrewM from "@/screens/SqPCrewM";
import SqPCrewD from "@/screens/SqPCrewD";

export default function Page() {
  return <Responsive m={<SqPCrewM />} d={<SqPCrewD />} />;
}
