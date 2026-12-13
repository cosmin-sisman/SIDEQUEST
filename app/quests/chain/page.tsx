import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadQuest } from "@/features/quests/queries";
import SqQuestChainM from "@/screens/SqQuestChainM";
import SqQuestChainD from "@/screens/SqQuestChainD";

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const fan = await requireFan();
  const { id } = await searchParams;
  const v = await loadQuest(fan, "chain", id);
  return <Responsive m={<SqQuestChainM {...v} />} d={<SqQuestChainD {...v} />} />;
}
