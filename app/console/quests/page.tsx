import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { requireStaff } from "@/lib/session";
import { safeEvent, questsData } from "@/features/console/queries";
import SqCQuestsM from "@/screens/SqCQuestsM";
import SqCQuestsD from "@/screens/SqCQuestsD";

export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireStaff();
  const event = await safeEvent();
  if (!event) redirect("/console/events");
  const { status } = await searchParams;
  const data = await questsData(event, status ?? "");
  return <Responsive m={<SqCQuestsM {...data} />} d={<SqCQuestsD {...data} />} />;
}
