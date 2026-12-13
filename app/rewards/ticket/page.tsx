import { Responsive } from "@/components/Responsive";
import SqPrizeM from "@/screens/SqPrizeM";
import SqPrizeD from "@/screens/SqPrizeD";

export default function Page() {
  return <Responsive m={<SqPrizeM />} d={<SqPrizeD />} />;
}
