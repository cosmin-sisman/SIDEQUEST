import { Responsive } from "@/components/Responsive";
import SqQuestTeamM from "@/screens/SqQuestTeamM";
import SqQuestTeamD from "@/screens/SqQuestTeamD";

export default function Page() {
  return <Responsive m={<SqQuestTeamM />} d={<SqQuestTeamD />} />;
}
