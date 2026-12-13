import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { requireStaff } from "@/lib/session";
import { safeEvent, inventoryData } from "@/features/console/queries";
import SqCInventoryM from "@/screens/SqCInventoryM";
import SqCInventoryD from "@/screens/SqCInventoryD";

export default async function Page() {
  await requireStaff();
  const event = await safeEvent();
  if (!event) redirect("/console/events");
  const data = await inventoryData(event);
  return <Responsive m={<SqCInventoryM {...data} />} d={<SqCInventoryD {...data} />} />;
}
