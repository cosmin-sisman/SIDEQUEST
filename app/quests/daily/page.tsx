import { Responsive } from "@/components/Responsive";
import SqQuestDailyM from "@/screens/SqQuestDailyM";
import SqQuestDailyD from "@/screens/SqQuestDailyD";

export default function Page() {
  return <Responsive m={<SqQuestDailyM />} d={<SqQuestDailyD />} />;
}
