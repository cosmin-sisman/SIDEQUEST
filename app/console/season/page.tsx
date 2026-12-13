import { Responsive } from "@/components/Responsive";
import SqCSeasonM from "@/screens/SqCSeasonM";
import SqCSeasonD from "@/screens/SqCSeasonD";
import { loadSeason } from "@/features/console-b/queries";

export default async function Page() {
  const data = await loadSeason();
  return <Responsive m={<SqCSeasonM {...data} />} d={<SqCSeasonD {...data} />} />;
}
