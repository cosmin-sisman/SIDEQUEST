import { Responsive } from "@/components/Responsive";
import SqQB2M from "@/screens/SqQB2M";
import SqQB2D from "@/screens/SqQB2D";
import { loadBuilder } from "@/features/builder/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string; step?: string }> }) {
  const data = await loadBuilder(await searchParams, true);
  return <Responsive m={<SqQB2M {...data} />} d={<SqQB2D {...data} />} />;
}
