import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadBadges } from "@/features/rewards/queries";
import SqBadgesM from "@/screens/SqBadgesM";
import SqBadgesD from "@/screens/SqBadgesD";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const fan = await requireFan();
  const data = await loadBadges(fan);
  return (
    <>
      <Responsive m={<SqBadgesM {...data} />} d={<SqBadgesD {...data} />} />
    </>
  );
}
