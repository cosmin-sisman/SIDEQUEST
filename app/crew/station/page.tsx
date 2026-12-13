import { Responsive } from "@/components/Responsive";
import SqStationM from "@/screens/SqStationM";
import SqStationD from "@/screens/SqStationD";

export default function Page() {
  return <Responsive m={<SqStationM />} d={<SqStationD />} />;
}
