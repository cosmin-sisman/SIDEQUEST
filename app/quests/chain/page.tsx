import { Responsive } from "@/components/Responsive";
import SqQuestChainM from "@/screens/SqQuestChainM";
import SqQuestChainD from "@/screens/SqQuestChainD";

export default function Page() {
  return <Responsive m={<SqQuestChainM />} d={<SqQuestChainD />} />;
}
