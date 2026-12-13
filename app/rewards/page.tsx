import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadWallet } from "@/features/rewards/queries";
import SqWalletM from "@/screens/SqWalletM";
import SqWalletD from "@/screens/SqWalletD";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const fan = await requireFan();
  const data = await loadWallet(fan, one(sp.tab));
  return (
    <>
      <Responsive m={<SqWalletM {...data} />} d={<SqWalletD {...data} />} />
    </>
  );
}
