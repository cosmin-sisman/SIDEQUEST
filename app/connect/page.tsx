import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { obj } from "@/lib/types";
import SqConnectM from "@/screens/SqConnectM";
import SqConnectD from "@/screens/SqConnectD";

export default async function Page() {
  const fan = await requireFan({ onboarding: true });
  const connections = obj(fan.connections);
  return <Responsive m={<SqConnectM connections={connections} />} d={<SqConnectD connections={connections} />} />;
}
