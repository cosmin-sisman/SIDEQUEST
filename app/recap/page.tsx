import { Responsive } from "@/components/Responsive";
import SqRecapM from "@/screens/SqRecapM";
import SqRecapD from "@/screens/SqRecapD";
import { requireFan } from "@/lib/session";
import { loadRecap } from "@/features/friends/queries";

export default async function Page() {
  const fan = await requireFan();
  const data = await loadRecap(fan);
  return <Responsive m={<SqRecapM data={data} />} d={<SqRecapD data={data} />} />;
}
