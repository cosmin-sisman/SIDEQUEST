import { Responsive } from "@/components/Responsive";
import SqPPayM from "@/screens/SqPPayM";
import SqPPayD from "@/screens/SqPPayD";
import { openProof } from "@/features/proofs-b/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await openProof("partner_payment", (await searchParams).step);
  const extra = { partner: d.cfg.partner ? String(d.cfg.partner) : (d.quest.brand ?? d.place?.name ?? null) };
  const rules = ["Buy at the partner stand.", "Type the receipt or order number.", "The partner confirms it in a moment."];
  const props = { base: d.base, rules, stepId: d.step.id, demo: !!d.cfg.demo, ...extra };
  return (
    <>
      <Responsive m={<SqPPayM {...props} />} d={<SqPPayD {...props} />} />
    </>
  );
}
