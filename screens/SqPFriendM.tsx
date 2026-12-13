import { ShellM, type Base } from "@/features/proofs-b/shell";
import { FriendPick, type FriendProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPFriendM.dc.html (phone, 390). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPFriendM({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<FriendProps, "v">) {
  void rules;
  return (
    <ShellM base={base}>
      <FriendPick v="m" {...p} />
    </ShellM>
  );
}
