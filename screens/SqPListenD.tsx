import { ShellD, type Base } from "@/features/proofs-b/shell";
import { ListenTimer, type ListenProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPListenD.dc.html (desktop, 1440). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPListenD({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<ListenProps, "v">) {
  return (
    <ShellD base={base} rules={rules}>
      <ListenTimer v="d" {...p} />
    </ShellD>
  );
}
