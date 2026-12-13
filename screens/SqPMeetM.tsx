import { ShellM, type Base } from "@/features/proofs-b/shell";
import { MeetForm, type MeetProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPMeetM.dc.html (phone, 390). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPMeetM({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<MeetProps, "v">) {
  void rules;
  return (
    <ShellM base={base}>
      <MeetForm v="m" {...p} />
    </ShellM>
  );
}
