import { Responsive } from "@/components/Responsive";
import SqQB5M from "@/screens/SqQB5M";
import SqQB5D from "@/screens/SqQB5D";
import { loadBuilder } from "@/features/builder/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string; step?: string }> }) {
  const data = await loadBuilder(await searchParams, true);
  return <Responsive m={<SqQB5M {...data} />} d={<SqQB5D {...data} />} />;
}
