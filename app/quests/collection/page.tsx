import { Responsive } from "@/components/Responsive";
import SqQuestCollectionM from "@/screens/SqQuestCollectionM";
import SqQuestCollectionD from "@/screens/SqQuestCollectionD";

export default function Page() {
  return <Responsive m={<SqQuestCollectionM />} d={<SqQuestCollectionD />} />;
}
