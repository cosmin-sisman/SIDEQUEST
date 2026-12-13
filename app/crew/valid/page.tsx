import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { standData, ticketByCode } from "@/features/crew/queries";
import { requireCrew } from "@/lib/session";
import SqKValidM from "@/screens/SqKValidM";
import SqKValidD from "@/screens/SqKValidD";

export default async function Page({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const crew = await requireCrew();
  const { code = "" } = await searchParams;
  const [ticket, stand] = await Promise.all([ticketByCode(code), standData(crew)]);
  if (!ticket) redirect(code ? `/crew/invalid?code=${encodeURIComponent(code)}&reason=unknown` : "/crew/scan");
  if (ticket.status !== "redeemed") redirect(`/crew/invalid?code=${encodeURIComponent(code)}&reason=${ticket.status === "expired" ? "expired" : "unknown"}`);
  return <Responsive m={<SqKValidM ticket={ticket} stand={stand} />} d={<SqKValidD ticket={ticket} stand={stand} />} />;
}
