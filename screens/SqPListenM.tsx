import { ShellM, type Base } from "@/features/proofs-b/shell";
import { ListenTimer, type ListenProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPListenM.dc.html (phone, 390). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPListenM({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<ListenProps, "v">) {
  void rules;
  return (
    <ShellM base={base}>
      <ListenTimer v="m" {...p} />
    </ShellM>
  );
}
