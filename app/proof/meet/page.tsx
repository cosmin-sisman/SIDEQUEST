import { Responsive } from "@/components/Responsive";
import SqPMeetM from "@/screens/SqPMeetM";
import SqPMeetD from "@/screens/SqPMeetD";

export default function Page() {
  return <Responsive m={<SqPMeetM />} d={<SqPMeetD />} />;
}
