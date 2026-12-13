import "server-only";
import { notFound } from "next/navigation";
import { db } from "@/lib/supabase/admin";
import { requireFan } from "@/lib/session";
import { DEMO, getProgress } from "@/lib/engine";
import { obj, type Step } from "@/lib/types";

/** What a proof screen may show: never the expected answer (unless demo hints are on). */
export function publicConfig(step: Step): Record<string, any> {
  const { code, tag, place_id, demo_score, questions, track, ...rest } = obj(step.config);
  const out: Record<string, any> = { ...rest };
  if (Array.isArray(questions)) out.questions = questions.map((q: any) => ({ q: q.q, options: q.options }));
  // The track is the answer only for audio matching; a listening step tells the fan what to play.
  if (track && step.proof_type !== "audio_match") out.track = String(track);
  if (DEMO) {
    out.demo = true;
    if (code) out.demoCode = String(code);
    if (track) out.demoTrack = String(track);
    if (Array.isArray(questions)) out.demoAnswers = questions.map((q: any) => q.answer);
  }
  return out;
}

/**
 * Data for a proof screen (/proof/<slug>?step=<id>). Without ?step it picks the first live step of that
 * proof type the fan has not done yet, so every proof route works on its own.
 */
export async function loadProof(proofType: string, stepId?: string) {
  const fan = await requireFan();
  const progress = await getProgress(fan.id);
  let step: Step | null = null;
  if (stepId) step = (await db().from("quest_steps").select("*").eq("id", stepId).maybeSingle()).data;
  if (!step) {
    const { data: live } = await db().from("quests").select("id").eq("status", "live");
    const { data: steps } = await db().from("quest_steps").select("*").eq("proof_type", proofType).in("quest_id", (live ?? []).map((q) => q.id)).order("idx");
    step = (steps ?? []).find((s) => !progress.steps[s.id]) ?? steps?.[0] ?? null;
  }
  if (!step) notFound();
  const [{ data: quest }, { data: steps }, place] = await Promise.all([
    db().from("quests").select("*").eq("id", step.quest_id).single(),
    db().from("quest_steps").select("id, idx, title, proof_type, xp, quest_id").eq("quest_id", step.quest_id).order("idx"),
    step.place_id ? db().from("places").select("*").eq("id", step.place_id).maybeSingle().then((r) => r.data) : Promise.resolve(null),
  ]);
  if (!quest) notFound();
  const reward = quest.reward_id ? (await db().from("rewards").select("*").eq("id", quest.reward_id).maybeSingle()).data : null;
  const { config: _secret, ...safeStep } = step;
  return {
    fan,
    quest,
    step: safeStep,
    cfg: publicConfig(step),
    place,
    reward,
    steps: steps ?? [],
    progress,
    state: progress.steps[step.id] ?? null, // "passed" | "review" | null
    stepNumber: (steps ?? []).findIndex((s) => s.id === step!.id) + 1,
  };
}
export type ProofData = Awaited<ReturnType<typeof loadProof>>;
