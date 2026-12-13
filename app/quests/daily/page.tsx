import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadQuest } from "@/features/quests/queries";
import SqQuestDailyM from "@/screens/SqQuestDailyM";
import SqQuestDailyD from "@/screens/SqQuestDailyD";

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const fan = await requireFan();
  const { id } = await searchParams;
  const v = await loadQuest(fan, "daily", id);
  return <Responsive m={<SqQuestDailyM {...v} />} d={<SqQuestDailyD {...v} />} />;
}
