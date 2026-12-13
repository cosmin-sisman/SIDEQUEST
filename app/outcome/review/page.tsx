import { Responsive } from "@/components/Responsive";
import SqReviewM from "@/screens/SqReviewM";
import SqReviewD from "@/screens/SqReviewD";

export default function Page() {
  return <Responsive m={<SqReviewM />} d={<SqReviewD />} />;
}
