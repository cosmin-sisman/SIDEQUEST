import { ShellD, type Base } from "@/features/proofs-b/shell";
import { MeetForm, type MeetProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPMeetD.dc.html (desktop, 1440). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPMeetD({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<MeetProps, "v">) {
  return (
    <ShellD base={base} rules={rules}>
      <MeetForm v="d" {...p} />
    </ShellD>
  );
}
