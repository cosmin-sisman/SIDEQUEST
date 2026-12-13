import { Responsive } from "@/components/Responsive";
import SqPGpsM from "@/screens/SqPGpsM";
import SqPGpsD from "@/screens/SqPGpsD";

export default function Page() {
  return <Responsive m={<SqPGpsM />} d={<SqPGpsD />} />;
}
