import { Responsive } from "@/components/Responsive";
import SqPLiveM from "@/screens/SqPLiveM";
import SqPLiveD from "@/screens/SqPLiveD";
import { openProof, liveFor } from "@/features/proofs-b/queries";
import { media } from "@/lib/media";
import { LiveWatch } from "@/features/proofs-b/controls";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await openProof("live_moment", (await searchParams).step);
  const extra = await liveFor(d.quest.id);
  const rules = ["It counts only while the moment is live.", "The artist starts it; this screen switches by itself.", "One tap while the countdown runs is enough."];
  const props = { base: d.base, rules, stepId: d.step.id, demo: !!d.cfg.demo, ...extra, bg: media(d.step.img ?? d.quest.img) };
  return (
    <>
      <LiveWatch />
      <Responsive m={<SqPLiveM {...props} />} d={<SqPLiveD {...props} />} />
    </>
  );
}
