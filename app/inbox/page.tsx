import { Responsive } from "@/components/Responsive";
import SqInboxM from "@/screens/SqInboxM";
import SqInboxD from "@/screens/SqInboxD";

export default function Page() {
  return <Responsive m={<SqInboxM />} d={<SqInboxD />} />;
}
