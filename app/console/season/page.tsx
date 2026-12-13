import { Responsive } from "@/components/Responsive";
import SqCSeasonM from "@/screens/SqCSeasonM";
import SqCSeasonD from "@/screens/SqCSeasonD";

export default function Page() {
  return <Responsive m={<SqCSeasonM />} d={<SqCSeasonD />} />;
}
