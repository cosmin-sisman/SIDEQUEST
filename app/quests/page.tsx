import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadQuests } from "@/features/home/queries";
import SqQuestsM from "@/screens/SqQuestsM";
import SqQuestsD from "@/screens/SqQuestsD";

export const dynamic = "force-dynamic";
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const fan = await requireFan();
  const sp = await searchParams;
  const data = await loadQuests(fan, { form: one(sp.form), brand: one(sp.brand), prize: one(sp.prize) });
  return <Responsive m={<SqQuestsM {...data} />} d={<SqQuestsD {...data} />} />;
}
