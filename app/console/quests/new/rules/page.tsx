import { Responsive } from "@/components/Responsive";
import SqQB4M from "@/screens/SqQB4M";
import SqQB4D from "@/screens/SqQB4D";
import { loadBuilder } from "@/features/builder/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string; step?: string }> }) {
  const data = await loadBuilder(await searchParams, true);
  return <Responsive m={<SqQB4M {...data} />} d={<SqQB4D {...data} />} />;
}
