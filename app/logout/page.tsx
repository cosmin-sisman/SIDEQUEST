import { Responsive } from "@/components/Responsive";
import SqLogoutM from "@/screens/SqLogoutM";
import SqLogoutD from "@/screens/SqLogoutD";

export default function Page() {
  return <Responsive m={<SqLogoutM />} d={<SqLogoutD />} />;
}
