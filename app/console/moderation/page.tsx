import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { requireStaff } from "@/lib/session";
import { safeEvent, moderationData } from "@/features/console/queries";
import SqCModerationM from "@/screens/SqCModerationM";
import SqCModerationD from "@/screens/SqCModerationD";

export default async function Page() {
  await requireStaff();
  const event = await safeEvent();
  if (!event) redirect("/console/events");
  const data = await moderationData(event);
  return <Responsive m={<SqCModerationM {...data} />} d={<SqCModerationD {...data} />} />;
}
