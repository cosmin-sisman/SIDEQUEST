import { Responsive } from "@/components/Responsive";
import SqQB1M from "@/screens/SqQB1M";
import SqQB1D from "@/screens/SqQB1D";
import { loadBuilder } from "@/features/builder/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string; step?: string }> }) {
  const data = await loadBuilder(await searchParams, false);
  return <Responsive m={<SqQB1M {...data} />} d={<SqQB1D {...data} />} />;
}
