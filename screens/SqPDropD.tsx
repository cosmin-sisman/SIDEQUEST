import { ShellD, type Base } from "@/features/proofs-b/shell";
import { DropClaim, type DropProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPDropD.dc.html (desktop, 1440). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPDropD({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<DropProps, "v">) {
  return (
    <ShellD base={base} rules={rules}>
      <DropClaim v="d" {...p} />
    </ShellD>
  );
}
