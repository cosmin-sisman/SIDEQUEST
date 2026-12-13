import { Responsive } from "@/components/Responsive";
import SqFeedbackM from "@/screens/SqFeedbackM";
import SqFeedbackD from "@/screens/SqFeedbackD";

export default function Page() {
  return <Responsive m={<SqFeedbackM />} d={<SqFeedbackD />} />;
}
