import { Responsive } from "@/components/Responsive";
import SqCPartnersM from "@/screens/SqCPartnersM";
import SqCPartnersD from "@/screens/SqCPartnersD";
import { loadPartners } from "@/features/console-b/queries";

export default async function Page() {
  const data = await loadPartners();
  return <Responsive m={<SqCPartnersM {...data} />} d={<SqCPartnersD {...data} />} />;
}
