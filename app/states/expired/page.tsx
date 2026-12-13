import { Responsive } from "@/components/Responsive";
import SqExpiredM from "@/screens/SqExpiredM";
import SqExpiredD from "@/screens/SqExpiredD";

export default function Page() {
  return <Responsive m={<SqExpiredM />} d={<SqExpiredD />} />;
}
