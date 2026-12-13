import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadShopItem } from "@/features/rewards/queries";
import SqShopItemM from "@/screens/SqShopItemM";
import SqShopItemD from "@/screens/SqShopItemD";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const fan = await requireFan();
  const data = await loadShopItem(fan, one(sp.id));
  return (
    <>
      <Responsive m={<SqShopItemM {...data} />} d={<SqShopItemD {...data} />} />
    </>
  );
}
