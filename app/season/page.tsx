import { Responsive } from "@/components/Responsive";
import SqSeasonM from "@/screens/SqSeasonM";
import SqSeasonD from "@/screens/SqSeasonD";

export default function Page() {
  return <Responsive m={<SqSeasonM />} d={<SqSeasonD />} />;
}
