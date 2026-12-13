import { ShellD, type Base } from "@/features/proofs-b/shell";
import { PayForm, type PayProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPPayD.dc.html (desktop, 1440). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPPayD({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<PayProps, "v">) {
  return (
    <ShellD base={base} rules={rules}>
      <PayForm v="d" {...p} />
    </ShellD>
  );
}
