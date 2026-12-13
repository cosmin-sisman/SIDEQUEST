import { Responsive } from "@/components/Responsive";
import SqBadgesM from "@/screens/SqBadgesM";
import SqBadgesD from "@/screens/SqBadgesD";

export default function Page() {
  return <Responsive m={<SqBadgesM />} d={<SqBadgesD />} />;
}
