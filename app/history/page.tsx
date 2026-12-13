import { Responsive } from "@/components/Responsive";
import SqHistoryM from "@/screens/SqHistoryM";
import SqHistoryD from "@/screens/SqHistoryD";

export default function Page() {
  return <Responsive m={<SqHistoryM />} d={<SqHistoryD />} />;
}
