import { ShellD, type Base } from "@/features/proofs-b/shell";
import { CluePick, type ClueProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPClueD.dc.html (desktop, 1440). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPClueD({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<ClueProps, "v">) {
  return (
    <ShellD base={base} rules={rules}>
      <CluePick v="d" {...p} />
    </ShellD>
  );
}
