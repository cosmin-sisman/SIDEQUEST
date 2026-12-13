import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { requireStaff } from "@/lib/session";
import { safeEvent, pushData } from "@/features/console/queries";
import SqCPushM from "@/screens/SqCPushM";
import SqCPushD from "@/screens/SqCPushD";

export default async function Page() {
  await requireStaff();
  const event = await safeEvent();
  if (!event) redirect("/console/events");
  const data = await pushData(event);
  return <Responsive m={<SqCPushM {...data} />} d={<SqCPushD {...data} />} />;
}
