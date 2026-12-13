import { Responsive } from "@/components/Responsive";
import SqPAdaptiveM from "@/screens/SqPAdaptiveM";
import SqPAdaptiveD from "@/screens/SqPAdaptiveD";
import { openProof } from "@/features/proofs-b/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await openProof("adaptive_ai", (await searchParams).step);
  const options: { id: string; title: string; summary: string }[] = Array.isArray(d.cfg.options) ? d.cfg.options.map((o: any) => ({ id: String(o.id), title: String(o.title ?? o.id), summary: String(o.summary ?? "") })) : [];
  const extra = { options };
  const rules = ["Pick the path that fits you.", "Any path counts for this step."];
  const props = { base: d.base, rules, stepId: d.step.id, demo: !!d.cfg.demo, ...extra };
  return (
    <>
      <Responsive m={<SqPAdaptiveM {...props} />} d={<SqPAdaptiveD {...props} />} />
    </>
  );
}
