import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadReview } from "@/features/quests/queries";
import SqReviewM from "@/screens/SqReviewM";
import SqReviewD from "@/screens/SqReviewD";

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const fan = await requireFan();
  const { c } = await searchParams;
  const v = await loadReview(fan, c);
  return <Responsive m={<SqReviewM {...v} />} d={<SqReviewD {...v} />} />;
}
