import { Responsive } from "@/components/Responsive";
import SqSignUpM from "@/screens/SqSignUpM";
import SqSignUpD from "@/screens/SqSignUpD";

export default function Page() {
  return <Responsive m={<SqSignUpM />} d={<SqSignUpD />} />;
}
