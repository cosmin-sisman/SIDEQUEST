import { Responsive } from "@/components/Responsive";
import SqEditProfileM from "@/screens/SqEditProfileM";
import SqEditProfileD from "@/screens/SqEditProfileD";

export default function Page() {
  return <Responsive m={<SqEditProfileM />} d={<SqEditProfileD />} />;
}
