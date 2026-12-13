import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { requireStaff } from "@/lib/session";
import { safeEvent, questsData } from "@/features/console/queries";
import SqCQuestsM from "@/screens/SqCQuestsM";
import SqCQuestsD from "@/screens/SqCQuestsD";

export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string; q?: string; form?: string }> }) {
  await requireStaff();
  const event = await safeEvent();
  if (!event) redirect("/console/events");
  const { status, q, form } = await searchParams;
  const data = await questsData(event, status ?? "", typeof q === "string" ? q.slice(0, 80) : "", typeof form === "string" ? form : "");
  return <Responsive m={<SqCQuestsM {...data} />} d={<SqCQuestsD {...data} />} />;
}
