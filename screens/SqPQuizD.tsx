import { ShellD, type Base } from "@/features/proofs-b/shell";
import { QuizGame, type QuizProps } from "@/features/proofs-b/controls";

// Design: design-ref/SqPQuizD.dc.html (desktop, 1440). Frame in features/proofs-b/shell.tsx, control in controls.tsx.
export default function SqPQuizD({ base, rules, ...p }: { base: Base; rules: string[] } & Omit<QuizProps, "v">) {
  return (
    <ShellD base={base} rules={rules}>
      <QuizGame v="d" {...p} />
    </ShellD>
  );
}
