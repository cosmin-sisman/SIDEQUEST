import { ShellM, type Base } from "@/features/proofs-b/shell";
import { AdaptivePick, type AdaptiveProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPAdaptiveM.dc.html (phone, 390). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPAdaptiveM({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<AdaptiveProps, "v">) {
  void rules;
  return (
    <ShellM base={base}>
      <AdaptivePick v="m" {...p} />
    </ShellM>
  );
}
