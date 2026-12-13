import { Responsive } from "@/components/Responsive";
import SqPListenM from "@/screens/SqPListenM";
import SqPListenD from "@/screens/SqPListenD";
import { openProof } from "@/features/proofs-b/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await openProof("listening", (await searchParams).step);
  const seconds = Number(d.cfg.seconds ?? 30);
  const extra = { seconds, track: d.cfg.track ? String(d.cfg.track) : d.cfg.demoTrack ? String(d.cfg.demoTrack) : null, img: d.base.questImg, artist: d.cfg.artist ? String(d.cfg.artist) : null };
  const rules = [`Listen for ${seconds} seconds in total.`, "The timer runs only while it plays.", "You can pause and come back."];
  const props = { base: d.base, rules, stepId: d.step.id, demo: !!d.cfg.demo, ...extra };
  return (
    <>
      <Responsive m={<SqPListenM {...props} />} d={<SqPListenD {...props} />} />
    </>
  );
}
