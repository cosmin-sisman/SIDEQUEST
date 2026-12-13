import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadEvent } from "@/features/home/queries";
import SqEventM from "@/screens/SqEventM";
import SqEventD from "@/screens/SqEventD";

export const dynamic = "force-dynamic";

export default async function Page() {
  const fan = await requireFan();
  const data = await loadEvent(fan);
  return <Responsive m={<SqEventM {...data} />} d={<SqEventD {...data} />} />;
}
