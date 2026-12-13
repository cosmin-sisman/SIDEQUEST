import { Responsive } from "@/components/Responsive";
import SqScheduleM from "@/screens/SqScheduleM";
import SqScheduleD from "@/screens/SqScheduleD";

export default function Page() {
  return <Responsive m={<SqScheduleM />} d={<SqScheduleD />} />;
}
