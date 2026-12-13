import { Responsive } from "@/components/Responsive";
import { standData, ticketByCode } from "@/features/crew/queries";
import { requireCrew } from "@/lib/session";
import SqKInvalidM from "@/screens/SqKInvalidM";
import SqKInvalidD from "@/screens/SqKInvalidD";

export default async function Page({ searchParams }: { searchParams: Promise<{ code?: string; reason?: string }> }) {
  const crew = await requireCrew();
  const { code = "", reason = "unknown" } = await searchParams;
  const [ticket, stand] = await Promise.all([ticketByCode(code), standData(crew)]);
  const data = { code, reason, ticket, stand };
  return <Responsive m={<SqKInvalidM {...data} />} d={<SqKInvalidD {...data} />} />;
}
