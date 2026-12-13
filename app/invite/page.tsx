import { Responsive } from "@/components/Responsive";
import SqInviteM from "@/screens/SqInviteM";
import SqInviteD from "@/screens/SqInviteD";

export default function Page() {
  return <Responsive m={<SqInviteM />} d={<SqInviteD />} />;
}
