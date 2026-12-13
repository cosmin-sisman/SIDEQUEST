import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { requireStaff } from "@/lib/session";
import { safeEvent, overviewData } from "@/features/console/queries";
import SqCOverviewM from "@/screens/SqCOverviewM";
import SqCOverviewD from "@/screens/SqCOverviewD";

export default async function Page() {
  await requireStaff();
  const event = await safeEvent();
  if (!event) redirect("/console/events");
  const data = await overviewData(event);
  return <Responsive m={<SqCOverviewM {...data} />} d={<SqCOverviewD {...data} />} />;
}
