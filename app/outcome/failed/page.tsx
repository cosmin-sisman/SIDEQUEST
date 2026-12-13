import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadFailed } from "@/features/quests/queries";
import SqFailedM from "@/screens/SqFailedM";
import SqFailedD from "@/screens/SqFailedD";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string; reason?: string }> }) {
  const fan = await requireFan();
  const { step, reason } = await searchParams;
  const v = await loadFailed(fan, step, reason);
  return <Responsive m={<SqFailedM {...v} />} d={<SqFailedD {...v} />} />;
}
