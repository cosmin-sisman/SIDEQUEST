import { Responsive } from "@/components/Responsive";
import SqFriendsM from "@/screens/SqFriendsM";
import SqFriendsD from "@/screens/SqFriendsD";

export default function Page() {
  return <Responsive m={<SqFriendsM />} d={<SqFriendsD />} />;
}
