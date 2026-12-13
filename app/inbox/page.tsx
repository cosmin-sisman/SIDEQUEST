import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadInbox } from "@/features/home/queries";
import SqInboxM from "@/screens/SqInboxM";
import SqInboxD from "@/screens/SqInboxD";

export const dynamic = "force-dynamic";

export default async function Page() {
  const fan = await requireFan();
  const data = await loadInbox(fan);
  return <Responsive m={<SqInboxM {...data} />} d={<SqInboxD {...data} />} />;
}
