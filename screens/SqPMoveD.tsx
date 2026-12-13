import { ShellD, type Base } from "@/features/proofs-b/shell";
import { MoveCounter, type MoveProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPMoveD.dc.html (desktop, 1440). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPMoveD({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<MoveProps, "v">) {
  return (
    <ShellD base={base} rules={rules}>
      <MoveCounter v="d" {...p} />
    </ShellD>
  );
}
