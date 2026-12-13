import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadSearch } from "@/features/home/queries";
import SqSearchM from "@/screens/SqSearchM";
import SqSearchD from "@/screens/SqSearchD";

export const dynamic = "force-dynamic";
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const fan = await requireFan();
  const sp = await searchParams;
  const data = await loadSearch(fan, one(sp.q) ?? "");
  return <Responsive m={<SqSearchM {...data} />} d={<SqSearchD {...data} />} />;
}
