import { Responsive } from "@/components/Responsive";
import SqStreakM from "@/screens/SqStreakM";
import SqStreakD from "@/screens/SqStreakD";

export default function Page() {
  return <Responsive m={<SqStreakM />} d={<SqStreakD />} />;
}
