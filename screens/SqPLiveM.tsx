import { ShellM, type Base } from "@/features/proofs-b/shell";
import { LiveNow, type LiveProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPLiveM.dc.html (phone, 390). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPLiveM({ base, rules, bg, ...p }: { base: Base; rules: string[]; bg: string } & Omit<LiveProps, "v">) {
  void rules;
  return (
    <ShellM base={base} bg={bg}>
      <LiveNow v="m" {...p} />
    </ShellM>
  );
}
