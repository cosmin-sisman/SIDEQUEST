import { Responsive } from "@/components/Responsive";
import SqLogInM from "@/screens/SqLogInM";
import SqLogInD from "@/screens/SqLogInD";

export default function Page() {
  return <Responsive m={<SqLogInM />} d={<SqLogInD />} />;
}
