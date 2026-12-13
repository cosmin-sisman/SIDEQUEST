import { Responsive } from "@/components/Responsive";
import SqVerifyM from "@/screens/SqVerifyM";
import SqVerifyD from "@/screens/SqVerifyD";

export default function Page() {
  return <Responsive m={<SqVerifyM />} d={<SqVerifyD />} />;
}
