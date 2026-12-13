import { Responsive } from "@/components/Responsive";
import SqPFriendM from "@/screens/SqPFriendM";
import SqPFriendD from "@/screens/SqPFriendD";

export default function Page() {
  return <Responsive m={<SqPFriendM />} d={<SqPFriendD />} />;
}
