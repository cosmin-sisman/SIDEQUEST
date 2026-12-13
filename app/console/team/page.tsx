import { Responsive } from "@/components/Responsive";
import SqCTeamM from "@/screens/SqCTeamM";
import SqCTeamD from "@/screens/SqCTeamD";

export default function Page() {
  return <Responsive m={<SqCTeamM />} d={<SqCTeamD />} />;
}
