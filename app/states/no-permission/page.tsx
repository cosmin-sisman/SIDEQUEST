import { Responsive } from "@/components/Responsive";
import SqNoPermM from "@/screens/SqNoPermM";
import SqNoPermD from "@/screens/SqNoPermD";

export default function Page() {
  return <Responsive m={<SqNoPermM />} d={<SqNoPermD />} />;
}
