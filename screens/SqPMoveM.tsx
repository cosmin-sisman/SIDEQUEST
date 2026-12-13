import { ShellM, type Base } from "@/features/proofs-b/shell";
import { MoveCounter, type MoveProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPMoveM.dc.html (phone, 390). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPMoveM({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<MoveProps, "v">) {
  void rules;
  return (
    <ShellM base={base}>
      <MoveCounter v="m" {...p} />
    </ShellM>
  );
}
