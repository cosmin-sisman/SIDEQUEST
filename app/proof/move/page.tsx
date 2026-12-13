import { Responsive } from "@/components/Responsive";
import SqPMoveM from "@/screens/SqPMoveM";
import SqPMoveD from "@/screens/SqPMoveD";
import { openProof } from "@/features/proofs-b/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await openProof("movement", (await searchParams).step);
  const goal = Number(d.cfg.steps ?? 500);
  const extra = { goal };
  const rules = [`${goal.toLocaleString("en-US")} steps.`, "Counted by the motion sensor of your phone.", "No sensor? Count by hand, one tap a step."];
  const props = { base: d.base, rules, stepId: d.step.id, demo: !!d.cfg.demo, ...extra };
  return (
    <>
      <Responsive m={<SqPMoveM {...props} />} d={<SqPMoveD {...props} />} />
    </>
  );
}
