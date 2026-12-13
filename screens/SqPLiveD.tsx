import { ShellD, type Base } from "@/features/proofs-b/shell";
import { LiveNow, type LiveProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPLiveD.dc.html (desktop, 1440). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPLiveD({ base, rules, bg, ...p }: { base: Base; rules: string[]; bg: string } & Omit<LiveProps, "v">) {
  void bg;
  return (
    <ShellD base={base} rules={rules}>
      <LiveNow v="d" {...p} />
    </ShellD>
  );
}
