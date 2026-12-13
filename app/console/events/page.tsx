import { Responsive } from "@/components/Responsive";
import SqCEventsM from "@/screens/SqCEventsM";
import SqCEventsD from "@/screens/SqCEventsD";

export default function Page() {
  return <Responsive m={<SqCEventsM />} d={<SqCEventsD />} />;
}
