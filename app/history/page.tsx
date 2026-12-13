import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadHistory } from "@/features/rewards/queries";
import SqHistoryM from "@/screens/SqHistoryM";
import SqHistoryD from "@/screens/SqHistoryD";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const fan = await requireFan();
  const data = await loadHistory(fan, one(sp.f));
  return (
    <>
      <Responsive m={<SqHistoryM {...data} />} d={<SqHistoryD {...data} />} />
    </>
  );
}
