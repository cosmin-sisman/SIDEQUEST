import { Responsive } from "@/components/Responsive";
import SqKScanM from "@/screens/SqKScanM";
import SqKScanD from "@/screens/SqKScanD";

export default function Page() {
  return <Responsive m={<SqKScanM />} d={<SqKScanD />} />;
}
