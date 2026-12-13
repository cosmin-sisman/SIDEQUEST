import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadPrize } from "@/features/rewards/queries";
import SqPrizeM from "@/screens/SqPrizeM";
import SqPrizeD from "@/screens/SqPrizeD";
import { AutoRefresh } from "@/features/rewards/client";
type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const fan = await requireFan();
  const data = await loadPrize(fan, one(sp.id));
  return (
    <>
      {data.ticket?.status === "held" ? <AutoRefresh /> : null}
      <Responsive m={<SqPrizeM {...data} />} d={<SqPrizeD {...data} />} />
    </>
  );
}
