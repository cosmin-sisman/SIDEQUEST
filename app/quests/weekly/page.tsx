import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadQuest } from "@/features/quests/queries";
import SqQuestWeeklyM from "@/screens/SqQuestWeeklyM";
import SqQuestWeeklyD from "@/screens/SqQuestWeeklyD";

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const fan = await requireFan();
  const { id } = await searchParams;
  const v = await loadQuest(fan, "weekly", id);
  return <Responsive m={<SqQuestWeeklyM {...v} />} d={<SqQuestWeeklyD {...v} />} />;
}
