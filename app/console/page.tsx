import { Responsive } from "@/components/Responsive";
import SqCOverviewM from "@/screens/SqCOverviewM";
import SqCOverviewD from "@/screens/SqCOverviewD";

export default function Page() {
  return <Responsive m={<SqCOverviewM />} d={<SqCOverviewD />} />;
}
