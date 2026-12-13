import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadQuest } from "@/features/quests/queries";
import SqQuestCollectionM from "@/screens/SqQuestCollectionM";
import SqQuestCollectionD from "@/screens/SqQuestCollectionD";

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const fan = await requireFan();
  const { id } = await searchParams;
  const v = await loadQuest(fan, "collection", id);
  return <Responsive m={<SqQuestCollectionM {...v} />} d={<SqQuestCollectionD {...v} />} />;
}
