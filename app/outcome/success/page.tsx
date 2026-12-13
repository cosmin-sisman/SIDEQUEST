import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadSuccess } from "@/features/quests/queries";
import SqSuccessM from "@/screens/SqSuccessM";
import SqSuccessD from "@/screens/SqSuccessD";

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const fan = await requireFan();
  const { c } = await searchParams;
  const v = await loadSuccess(fan, c);
  return <Responsive m={<SqSuccessM {...v} />} d={<SqSuccessD {...v} />} />;
}
