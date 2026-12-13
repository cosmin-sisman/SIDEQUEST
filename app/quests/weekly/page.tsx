import { Responsive } from "@/components/Responsive";
import SqQuestWeeklyM from "@/screens/SqQuestWeeklyM";
import SqQuestWeeklyD from "@/screens/SqQuestWeeklyD";

export default function Page() {
  return <Responsive m={<SqQuestWeeklyM />} d={<SqQuestWeeklyD />} />;
}
