import { Responsive } from "@/components/Responsive";
import { requireStaff } from "@/lib/session";
import { eventsData } from "@/features/console/queries";
import SqCEventsM from "@/screens/SqCEventsM";
import SqCEventsD from "@/screens/SqCEventsD";

export default async function Page() {
  await requireStaff();
  const data = await eventsData();
  return <Responsive m={<SqCEventsM {...data} />} d={<SqCEventsD {...data} />} />;
}
