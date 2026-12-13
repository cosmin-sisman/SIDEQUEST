import { Responsive } from "@/components/Responsive";
import SqKSignInM from "@/screens/SqKSignInM";
import SqKSignInD from "@/screens/SqKSignInD";

export default function Page() {
  return <Responsive m={<SqKSignInM />} d={<SqKSignInD />} />;
}
