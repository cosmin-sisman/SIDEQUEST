import { Responsive } from "@/components/Responsive";
import SqPDropM from "@/screens/SqPDropM";
import SqPDropD from "@/screens/SqPDropD";
import { openProof, dropLeft } from "@/features/proofs-b/queries";
import { media } from "@/lib/media";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await openProof("limited_drop", (await searchParams).step);
  const capacity = Number(d.cfg.capacity ?? 50);
  const extra = { img: media(d.step.img ?? d.reward?.img ?? d.quest.img), capacity, left: await dropLeft(d.step.id, capacity), item: d.reward?.name ?? d.step.title ?? d.quest.title, fallback: d.reward?.fallback_points ?? 0 };
  const rules = [`${capacity.toLocaleString("en-US")} in total, one per fan.`, "First come, first served.", "The number left is counted live."];
  const props = { base: d.base, rules, stepId: d.step.id, demo: !!d.cfg.demo, ...extra };
  return (
    <>
      <Responsive m={<SqPDropM {...props} />} d={<SqPDropD {...props} />} />
    </>
  );
}
