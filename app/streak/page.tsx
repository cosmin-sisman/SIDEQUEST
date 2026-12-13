import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadStreak } from "@/features/quests/queries";
import SqStreakM from "@/screens/SqStreakM";
import SqStreakD from "@/screens/SqStreakD";

export default async function Page() {
  const fan = await requireFan();
  const v = await loadStreak(fan);
  return <Responsive m={<SqStreakM {...v} />} d={<SqStreakD {...v} />} />;
}
