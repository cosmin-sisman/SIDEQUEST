import { Responsive } from "@/components/Responsive";
import SqNotifsM from "@/screens/SqNotifsM";
import SqNotifsD from "@/screens/SqNotifsD";

export default function Page() {
  return <Responsive m={<SqNotifsM />} d={<SqNotifsD />} />;
}
