import { Responsive } from "@/components/Responsive";
import SqCPartnersM from "@/screens/SqCPartnersM";
import SqCPartnersD from "@/screens/SqCPartnersD";

export default function Page() {
  return <Responsive m={<SqCPartnersM />} d={<SqCPartnersD />} />;
}
