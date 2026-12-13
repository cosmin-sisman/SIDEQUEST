import { Responsive } from "@/components/Responsive";
import SqPQuizM from "@/screens/SqPQuizM";
import SqPQuizD from "@/screens/SqPQuizD";
import { openProof } from "@/features/proofs-b/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await openProof("timed_quiz", (await searchParams).step);
  const questions: { q: string; options: string[] }[] = Array.isArray(d.cfg.questions) ? d.cfg.questions.map((q: any) => ({ q: String(q.q ?? ""), options: Array.isArray(q.options) ? q.options.map(String) : [] })) : [];
  const seconds = Number(d.cfg.seconds ?? 60);
  const pass = Number(d.cfg.pass ?? questions.length);
  const extra = { questions, seconds, pass, demoAnswers: Array.isArray(d.cfg.demoAnswers) ? d.cfg.demoAnswers.map(Number) : undefined };
  const rules = [`${questions.length} questions, ${seconds} seconds for all of them.`, `You need ${pass} right answers.`, "When the time runs out, what you answered is sent."];
  const props = { base: d.base, rules, stepId: d.step.id, demo: !!d.cfg.demo, ...extra };
  return (
    <>
      <Responsive m={<SqPQuizM {...props} />} d={<SqPQuizD {...props} />} />
    </>
  );
}
