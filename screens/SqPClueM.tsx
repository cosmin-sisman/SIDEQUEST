import { ShellM, type Base } from "@/features/proofs-b/shell";
import { CluePick, type ClueProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPClueM.dc.html (phone, 390). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPClueM({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<ClueProps, "v">) {
  void rules;
  return (
    <ShellM base={base}>
      <CluePick v="m" {...p} />
    </ShellM>
  );
}
