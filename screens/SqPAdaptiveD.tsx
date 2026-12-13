import { ShellD, type Base } from "@/features/proofs-b/shell";
import { AdaptivePick, type AdaptiveProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPAdaptiveD.dc.html (desktop, 1440). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPAdaptiveD({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<AdaptiveProps, "v">) {
  return (
    <ShellD base={base} rules={rules}>
      <AdaptivePick v="d" {...p} />
    </ShellD>
  );
}
