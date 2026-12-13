import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadToday } from "@/features/home/queries";
import SqTodayM from "@/screens/SqTodayM";
import SqTodayD from "@/screens/SqTodayD";

export const dynamic = "force-dynamic";

export default async function Page() {
  const fan = await requireFan();
  const data = await loadToday(fan);
  return <Responsive m={<SqTodayM {...data} />} d={<SqTodayD {...data} />} />;
}
