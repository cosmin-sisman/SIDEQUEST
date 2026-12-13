import { ShellM, type Base } from "@/features/proofs-b/shell";
import { PayForm, type PayProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPPayM.dc.html (phone, 390). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPPayM({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<PayProps, "v">) {
  void rules;
  return (
    <ShellM base={base}>
      <PayForm v="m" {...p} />
    </ShellM>
  );
}
