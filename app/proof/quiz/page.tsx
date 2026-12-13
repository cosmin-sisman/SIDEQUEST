import { Responsive } from "@/components/Responsive";
import SqPQuizM from "@/screens/SqPQuizM";
import SqPQuizD from "@/screens/SqPQuizD";

export default function Page() {
  return <Responsive m={<SqPQuizM />} d={<SqPQuizD />} />;
}
