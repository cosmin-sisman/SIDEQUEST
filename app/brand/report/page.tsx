import { Responsive } from "@/components/Responsive";
import SqBReportM from "@/screens/SqBReportM";
import SqBReportD from "@/screens/SqBReportD";

export default function Page() {
  return <Responsive m={<SqBReportM />} d={<SqBReportD />} />;
}
