import { ShellM, type Base } from "@/features/proofs-b/shell";
import { QuizGame, type QuizProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPQuizM.dc.html (phone, 390). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPQuizM({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<QuizProps, "v">) {
  void rules;
  return (
    <ShellM base={base}>
      <QuizGame v="m" {...p} />
    </ShellM>
  );
}
