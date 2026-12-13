import { Responsive } from "@/components/Responsive";
import SqQBLibM from "@/screens/SqQBLibM";
import SqQBLibD from "@/screens/SqQBLibD";
import { loadBuilder } from "@/features/builder/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string; step?: string; pick?: string }> }) {
  const data = await loadBuilder(await searchParams, true);
  return <Responsive m={<SqQBLibM {...data} />} d={<SqQBLibD {...data} />} />;
}
