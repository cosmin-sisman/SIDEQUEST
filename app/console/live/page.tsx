import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { requireStaff } from "@/lib/session";
import { safeEvent, liveData } from "@/features/console/queries";
import SqCLiveM from "@/screens/SqCLiveM";
import SqCLiveD from "@/screens/SqCLiveD";

export default async function Page() {
  await requireStaff();
  const event = await safeEvent();
  if (!event) redirect("/console/events");
  const data = await liveData(event);
  return <Responsive m={<SqCLiveM {...data} />} d={<SqCLiveD {...data} />} />;
}
