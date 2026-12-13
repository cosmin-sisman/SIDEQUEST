import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadTeam } from "@/features/quests/queries";
import SqQuestTeamM from "@/screens/SqQuestTeamM";
import SqQuestTeamD from "@/screens/SqQuestTeamD";

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const fan = await requireFan();
  const { id } = await searchParams;
  const v = await loadTeam(fan, id);
  return <Responsive m={<SqQuestTeamM {...v} />} d={<SqQuestTeamD {...v} />} />;
}
