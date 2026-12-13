import { Responsive } from "@/components/Responsive";
import SqCAnalyticsM from "@/screens/SqCAnalyticsM";
import SqCAnalyticsD from "@/screens/SqCAnalyticsD";

export default function Page() {
  return <Responsive m={<SqCAnalyticsM />} d={<SqCAnalyticsD />} />;
}
