import { Responsive } from "@/components/Responsive";
import SqCTeamM from "@/screens/SqCTeamM";
import SqCTeamD from "@/screens/SqCTeamD";
import { loadTeam } from "@/features/console-b/queries";

export default async function Page() {
  const data = await loadTeam();
  return <Responsive m={<SqCTeamM {...data} />} d={<SqCTeamD {...data} />} />;
}
