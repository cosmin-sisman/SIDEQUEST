import { ShellM, type Base } from "@/features/proofs-b/shell";
import { DropClaim, type DropProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPDropM.dc.html (phone, 390). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPDropM({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<DropProps, "v">) {
  void rules;
  return (
    <ShellM base={base}>
      <DropClaim v="m" {...p} />
    </ShellM>
  );
}
