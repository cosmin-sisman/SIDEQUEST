import { Responsive } from "@/components/Responsive";
import SqFriendM from "@/screens/SqFriendM";
import SqFriendD from "@/screens/SqFriendD";

export default function Page() {
  return <Responsive m={<SqFriendM />} d={<SqFriendD />} />;
}
