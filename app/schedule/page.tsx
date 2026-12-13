import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadSchedule } from "@/features/home/queries";
import SqScheduleM from "@/screens/SqScheduleM";
import SqScheduleD from "@/screens/SqScheduleD";

export const dynamic = "force-dynamic";
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const fan = await requireFan();
  const sp = await searchParams;
  const data = await loadSchedule(fan, { day: one(sp.day), stage: one(sp.stage) });
  return <Responsive m={<SqScheduleM {...data} />} d={<SqScheduleD {...data} />} />;
}
