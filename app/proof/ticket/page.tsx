import { Responsive } from "@/components/Responsive";
import SqPTicketM from "@/screens/SqPTicketM";
import SqPTicketD from "@/screens/SqPTicketD";

export default function Page() {
  return <Responsive m={<SqPTicketM />} d={<SqPTicketD />} />;
}
