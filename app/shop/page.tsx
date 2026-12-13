import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadShop } from "@/features/rewards/queries";
import SqShopM from "@/screens/SqShopM";
import SqShopD from "@/screens/SqShopD";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const fan = await requireFan();
  const data = await loadShop(fan, one(sp.cat));
  return (
    <>
      <Responsive m={<SqShopM {...data} />} d={<SqShopD {...data} />} />
    </>
  );
}
