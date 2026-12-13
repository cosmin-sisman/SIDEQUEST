import { Responsive } from "@/components/Responsive";
import SqCSignInM from "@/screens/SqCSignInM";
import SqCSignInD from "@/screens/SqCSignInD";

export default function Page() {
  return <Responsive m={<SqCSignInM />} d={<SqCSignInD />} />;
}
