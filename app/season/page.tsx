import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadSeason } from "@/features/quests/queries";
import SqSeasonM from "@/screens/SqSeasonM";
import SqSeasonD from "@/screens/SqSeasonD";

export default async function Page() {
  const fan = await requireFan();
  const v = await loadSeason(fan);
  return <Responsive m={<SqSeasonM {...v} />} d={<SqSeasonD {...v} />} />;
}
