import { Responsive } from "@/components/Responsive";
import SqPClueM from "@/screens/SqPClueM";
import SqPClueD from "@/screens/SqPClueD";
import { openProof, eventPlaces } from "@/features/proofs-b/queries";
import { media } from "@/lib/media";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await openProof("photo_clue", (await searchParams).step);
  const extra = { img: media(d.step.img ?? d.quest.img), places: await eventPlaces(d.quest.event_id), hint: d.cfg.hint ? String(d.cfg.hint) : null, demoCode: d.cfg.demoCode as string | undefined };
  const rules = ["The photo shows a small part of a place at the event.", "Pick the place, or type the code you find there."];
  const props = { base: d.base, rules, stepId: d.step.id, demo: !!d.cfg.demo, ...extra };
  return (
    <>
      <Responsive m={<SqPClueM {...props} />} d={<SqPClueD {...props} />} />
    </>
  );
}
