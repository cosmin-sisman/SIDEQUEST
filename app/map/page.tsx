import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadMap } from "@/features/home/queries";
import SqMapM from "@/screens/SqMapM";
import SqMapD from "@/screens/SqMapD";

export const dynamic = "force-dynamic";
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const fan = await requireFan();
  const sp = await searchParams;
  const data = await loadMap(fan, { place: one(sp.place), kind: one(sp.kind) });
  return <Responsive m={<SqMapM {...data} />} d={<SqMapD {...data} />} />;
}
