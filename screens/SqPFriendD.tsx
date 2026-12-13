import { ShellD, type Base } from "@/features/proofs-b/shell";
import { FriendPick, type FriendProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPFriendD.dc.html (desktop, 1440). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPFriendD({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<FriendProps, "v">) {
  return (
    <ShellD base={base} rules={rules}>
      <FriendPick v="d" {...p} />
    </ShellD>
  );
}
