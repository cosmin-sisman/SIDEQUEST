import { Responsive } from "@/components/Responsive";
import SqEmptyM from "@/screens/SqEmptyM";
import SqEmptyD from "@/screens/SqEmptyD";

export default function Page() {
  return <Responsive m={<SqEmptyM />} d={<SqEmptyD />} />;
}
