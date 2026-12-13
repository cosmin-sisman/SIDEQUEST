import { Responsive } from "@/components/Responsive";
import SqHelpM from "@/screens/SqHelpM";
import SqHelpD from "@/screens/SqHelpD";

export default function Page() {
  return <Responsive m={<SqHelpM />} d={<SqHelpD />} />;
}
