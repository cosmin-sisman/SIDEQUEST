import { Responsive } from "@/components/Responsive";
import SqCFansM from "@/screens/SqCFansM";
import SqCFansD from "@/screens/SqCFansD";
import { loadFans } from "@/features/console-b/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string; level?: string; status?: string; fan?: string }> }) {
  const data = await loadFans(await searchParams);
  return <Responsive m={<SqCFansM {...data} />} d={<SqCFansD {...data} />} />;
}
