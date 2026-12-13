import "server-only";
import { db } from "@/lib/supabase/admin";
import { obj, type Fan, type Json, type Quest, type Step } from "@/lib/types";

// The quest engine: every proof on every screen goes through submitProof().
// It verifies the proof for the step's proof_type, records the completion, pays XP / points,
// and when the last step of the quest is done it issues the prize ticket and posts to the live feed.

export const DEMO = process.env.DEMO_HINTS === "1";
const TZ = "Europe/Bucharest";

export function today(d = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d); // YYYY-MM-DD
}

export function isoWeek(d = new Date()): string {
  const [y, m, dd] = today(d).split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, dd));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const w = Math.ceil(((t.getTime() - y0.getTime()) / 86400000 + 1) / 7);
  return `${t.getUTCFullYear()}-W${String(w).padStart(2, "0")}`;
}

/** Daily quests repeat per day, weekly per ISO week, everything else is done once. */
export function periodFor(form: string): string {
  return form === "daily" ? today() : form === "weekly" ? isoWeek() : "once";
}

export type Progress = {
  /** step id -> state, for the current period of its quest */
  steps: Record<string, "passed" | "review">;
  /** quest id -> completed in its current period */
  quests: Record<string, boolean>;
};

export async function getProgress(fanId: string): Promise<Progress> {
  const [quests, comps, done] = await Promise.all([
    db().from("quests").select("id, form"),
    db().from("completions").select("step_id, quest_id, period, status").eq("fan_id", fanId).in("status", ["passed", "review"]),
    db().from("quest_completions").select("quest_id, period").eq("fan_id", fanId),
  ]);
  const period = new Map((quests.data ?? []).map((q) => [q.id, periodFor(q.form)]));
  const out: Progress = { steps: {}, quests: {} };
  for (const c of comps.data ?? []) {
    if (period.get(c.quest_id) === c.period) out.steps[c.step_id] = c.status as "passed" | "review";
  }
  for (const q of done.data ?? []) {
    if (period.get(q.quest_id) === q.period) out.quests[q.quest_id] = true;
  }
  return out;
}

export type Outcome = {
  status: "passed" | "review" | "failed";
  stepId: string;
  questId: string;
  completionId?: string;
  /** failed: wrong_code | too_far | no_location | no_photo | not_verified | quiz_failed | too_slow | not_live | sold_out |
   *  locked | quest_closed | on_hold | team_incomplete | no_friend | too_short | streak_short | bad_link | no_match | unknown_step */
  reason?: string;
  score?: number;
  stepXp: number;
  questDone: boolean;
  questXp: number;
  questPoints: number;
  ticketId?: string | null;
  /** points paid instead of the prize when the stock ran out */
  fallbackPoints?: number;
};

type Verdict = { status: "passed" | "review" | "failed"; score?: number; reason?: string };
export type Proof = Record<string, unknown>;

const norm = (v: unknown) => String(v ?? "").trim().toUpperCase().replace(/[\s-]+/g, "");

function hashScore(seed: string): number {
  let h = 7;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) % 9973;
  return 0.82 + (h % 16) / 100; // 0.82 - 0.97: a clear photo passes
}

function metres(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const R = 6371000;
  const rad = (x: number) => (x * Math.PI) / 180;
  const dLat = rad(bLat - aLat);
  const dLng = rad(bLng - aLng);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(rad(aLat)) * Math.cos(rad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/** One rule per proof type. `step.config` (jsonb, server only) holds the expected answer. */
async function verify(step: Step, quest: Quest, fan: Fan, proof: Proof): Promise<Verdict> {
  const cfg = obj(step.config);
  // Demo switch (DEMO_HINTS=1): the presenter can force each outcome from the proof screen.
  if (DEMO && proof.demo === "fail") return { status: "failed", reason: "not_verified", score: 0.41 };
  if (DEMO && proof.demo === "review") return { status: "review", score: 0.71 };
  if (DEMO && proof.demo === "pass") return { status: "passed", score: 0.93 };

  switch (step.proof_type) {
    case "qr_scan":
    case "hidden_code":
    case "nfc_tap":
      return norm(proof.code) && norm(proof.code) === norm(cfg.code) ? { status: "passed" } : { status: "failed", reason: "wrong_code" };
    case "photo_clue":
      return (proof.place_id && proof.place_id === cfg.place_id) || (norm(proof.code) && norm(proof.code) === norm(cfg.code))
        ? { status: "passed" }
        : { status: "failed", reason: "wrong_code" };
    case "crew_scan": {
      const code = norm(proof.code);
      if (!code) return { status: "failed", reason: "wrong_code" };
      if (code === norm(cfg.code)) return { status: "passed" };
      let q = db().from("staff").select("id, stand_code").not("stand_code", "is", null);
      if (step.place_id) q = q.eq("stand_place_id", step.place_id);
      const { data } = await q;
      return (data ?? []).some((s) => norm(s.stand_code) === code) ? { status: "passed" } : { status: "failed", reason: "wrong_code" };
    }
    case "ticket_scan":
    case "partner_payment":
      // Ticketing / payment partners are simulated in the demo: any plausible reference passes.
      return norm(proof.code ?? proof.receipt).length >= 4 ? { status: "passed" } : { status: "failed", reason: "wrong_code" };
    case "gps_geofence": {
      const lat = Number(proof.lat);
      const lng = Number(proof.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng) || (lat === 0 && lng === 0)) return { status: "failed", reason: "no_location" };
      if (!step.place_id) return { status: "passed" };
      const { data: place } = await db().from("places").select("lat, lng, radius_m").eq("id", step.place_id).maybeSingle();
      if (!place?.lat || !place?.lng) return { status: "passed" };
      return metres(lat, lng, place.lat, place.lng) <= (place.radius_m ?? 80) ? { status: "passed" } : { status: "failed", reason: "too_far" };
    }
    case "photo_ai":
    case "video_ai": {
      if (!proof.path) return { status: "failed", reason: "no_photo" };
      const score = typeof cfg.demo_score === "number" ? cfg.demo_score : hashScore(String(proof.path));
      const pass = Number(cfg.pass ?? 0.8);
      const review = Number(cfg.review ?? 0.6);
      return score >= pass ? { status: "passed", score } : score >= review ? { status: "review", score } : { status: "failed", reason: "not_verified", score };
    }
    case "ugc_post":
      // A person checks public posts: they always land in the moderation queue.
      return /^https?:\/\/\S+\.\S+/.test(String(proof.url ?? "")) ? { status: "review", score: 0.7 } : { status: "failed", reason: "bad_link" };
    case "audio_match":
      return proof.matched === true || (norm(proof.track) && norm(proof.track) === norm(cfg.track)) ? { status: "passed" } : { status: "failed", reason: "no_match" };
    case "timed_quiz": {
      const questions: { answer: number }[] = Array.isArray(cfg.questions) ? cfg.questions : [];
      const answers: unknown[] = Array.isArray(proof.answers) ? proof.answers : [];
      const right = questions.filter((q, i) => Number(answers[i]) === Number(q.answer)).length;
      const need = Number(cfg.pass ?? questions.length);
      if (Number(proof.ms ?? 0) > (Number(cfg.seconds ?? 60) + 3) * 1000) return { status: "failed", reason: "too_slow" };
      return right >= need ? { status: "passed", score: questions.length ? right / questions.length : 1 } : { status: "failed", reason: "quiz_failed", score: questions.length ? right / questions.length : 0 };
    }
    case "live_moment": {
      const now = new Date().toISOString();
      const { data } = await db().from("live_moments").select("id").eq("quest_id", quest.id).lte("starts_at", now).gte("ends_at", now).limit(1);
      return data?.length ? { status: "passed" } : { status: "failed", reason: "not_live" };
    }
    case "limited_drop": {
      const { count } = await db().from("completions").select("id", { count: "exact", head: true }).eq("step_id", step.id).eq("status", "passed");
      return (count ?? 0) < Number(cfg.capacity ?? 50) ? { status: "passed" } : { status: "failed", reason: "sold_out" };
    }
    case "adaptive_ai":
      return proof.choice ? { status: "passed" } : { status: "failed", reason: "not_verified" };
    case "team": {
      // Teammates must be the fan's friends.
      const ids = [...new Set((Array.isArray(proof.members) ? proof.members : []).map(String))].filter((id) => id !== fan.id);
      if (!ids.length) return { status: "failed", reason: "team_incomplete" };
      const { data: friends } = await db().from("friendships").select("friend_id").eq("fan_id", fan.id).in("friend_id", ids);
      return (friends?.length ?? 0) + 1 >= Number(cfg.size ?? 2) ? { status: "passed" } : { status: "failed", reason: "team_incomplete" };
    }
    case "meet_someone": {
      const code = String(proof.code ?? "").trim();
      if (!code) return { status: "failed", reason: "wrong_code" };
      const { data: other } = await db().from("fans").select("id").ilike("invite_code", code).neq("id", fan.id).maybeSingle();
      if (!other) return { status: "failed", reason: "wrong_code" };
      await db().from("friendships").upsert(
        [{ fan_id: fan.id, friend_id: other.id }, { fan_id: other.id, friend_id: fan.id }],
        { onConflict: "fan_id,friend_id", ignoreDuplicates: true },
      );
      return { status: "passed" };
    }
    case "friend_challenge": {
      if (!proof.friend_id) return { status: "failed", reason: "no_friend" };
      const { data } = await db().from("friendships").select("friend_id").eq("fan_id", fan.id).eq("friend_id", String(proof.friend_id)).maybeSingle();
      return data ? { status: "passed" } : { status: "failed", reason: "no_friend" };
    }
    case "listening":
      return Number(proof.seconds ?? 0) >= Number(cfg.seconds ?? 30) ? { status: "passed" } : { status: "failed", reason: "too_short" };
    case "movement":
      return Number(proof.steps ?? 0) >= Number(cfg.steps ?? 500) ? { status: "passed" } : { status: "failed", reason: "too_short" };
    case "streak":
      return fan.streak >= Number(cfg.days ?? 3) ? { status: "passed" } : { status: "failed", reason: "streak_short" };
    default:
      return { status: "passed" };
  }
}

const fail = (step: { id: string; quest_id: string }, reason: string, score?: number): Outcome => ({
  status: "failed", stepId: step.id, questId: step.quest_id, reason, score, stepXp: 0, questDone: false, questXp: 0, questPoints: 0,
});

/** Verify a proof for a step and settle everything that follows from it. Safe to call twice. */
export async function submitProof(fanId: string, stepId: string, proof: Proof = {}): Promise<Outcome> {
  const { data: step } = await db().from("quest_steps").select("*").eq("id", stepId).maybeSingle();
  if (!step) return fail({ id: stepId, quest_id: "" }, "unknown_step");
  const [{ data: quest }, { data: fan }] = await Promise.all([
    db().from("quests").select("*").eq("id", step.quest_id).single(),
    db().from("fans").select("*").eq("id", fanId).single(),
  ]);
  if (!quest || !fan) return fail(step, "unknown_step");
  if (fan.status !== "active") return fail(step, "on_hold");
  if (quest.status !== "live") return fail(step, "quest_closed");
  const period = periodFor(quest.form);

  const { data: prior } = await db().from("completions").select("*").eq("fan_id", fanId).eq("step_id", stepId).eq("period", period).in("status", ["passed", "review"]).maybeSingle();
  if (prior) {
    const { data: qc } = await db().from("quest_completions").select("*").eq("fan_id", fanId).eq("quest_id", quest.id).eq("period", period).maybeSingle();
    return {
      status: prior.status as "passed" | "review", stepId, questId: quest.id, completionId: prior.id, score: prior.score ?? undefined,
      stepXp: 0, questDone: !!qc, questXp: 0, questPoints: 0, ticketId: qc?.ticket_id ?? null,
    };
  }

  if (quest.form === "chain") {
    const { data: before } = await db().from("quest_steps").select("id").eq("quest_id", quest.id).lt("idx", step.idx);
    if (before?.length) {
      const { data: done } = await db().from("completions").select("step_id").eq("fan_id", fanId).eq("period", period).eq("status", "passed").in("step_id", before.map((s) => s.id));
      if ((done?.length ?? 0) < before.length) return fail(step, "locked");
    }
  }

  const verdict = await verify(step, quest, fan, proof);
  const { demo: _demo, ...kept } = proof;
  const { data: row, error } = await db().from("completions").insert({
    fan_id: fanId, quest_id: quest.id, step_id: stepId, period,
    status: verdict.status === "failed" ? "rejected" : verdict.status,
    score: verdict.score ?? null, proof: kept as NonNullable<Json>, reason: verdict.reason ?? null,
  }).select("*").single();
  if (error || !row) return fail(step, "not_verified");
  if (verdict.status === "failed") return { ...fail(step, verdict.reason ?? "not_verified", verdict.score), completionId: row.id };
  if (verdict.status === "review") {
    return { status: "review", stepId, questId: quest.id, completionId: row.id, score: verdict.score, stepXp: 0, questDone: false, questXp: 0, questPoints: 0 };
  }
  const settled = await settle(fan, quest, step, period);
  return { status: "passed", stepId, questId: quest.id, completionId: row.id, score: verdict.score, ...settled };
}

/** Pay a passed step, and close the quest when it was the last one. */
async function settle(fan: Fan, quest: Quest, step: Step, period: string) {
  const out = { stepXp: step.xp, questDone: false, questXp: 0, questPoints: 0, ticketId: null as string | null, fallbackPoints: undefined as number | undefined };
  if (step.xp > 0) await db().rpc("award", { p_fan: fan.id, p_xp: step.xp, p_points: 0, p_reason: `Step: ${step.title}`, p_ref: step.id });

  const [{ data: steps }, { data: passed }] = await Promise.all([
    db().from("quest_steps").select("id").eq("quest_id", quest.id),
    db().from("completions").select("step_id").eq("fan_id", fan.id).eq("quest_id", quest.id).eq("period", period).eq("status", "passed"),
  ]);
  // A season runs on XP tiers until it ends: its milestone steps pay XP but never close it.
  if (quest.form === "season") return out;
  const need = Number(obj(quest.requires).steps ?? steps?.length ?? 1);
  const have = new Set((passed ?? []).map((c) => c.step_id)).size;
  if (have < need) return out;

  const { error } = await db().from("quest_completions").insert({ fan_id: fan.id, quest_id: quest.id, period, xp: quest.xp, points: quest.points });
  if (error) return out; // already closed by a parallel request
  out.questDone = true;
  out.questXp = quest.xp;
  out.questPoints = quest.points;
  await db().rpc("award", { p_fan: fan.id, p_xp: quest.xp, p_points: quest.points, p_reason: `Quest: ${quest.title}`, p_ref: quest.id });

  if (quest.reward_id) {
    const { data: ticket } = await db().rpc("issue_ticket", { p_fan: fan.id, p_reward: quest.reward_id, p_source: "quest", p_quest: quest.id });
    const t = ticket as { id?: string } | null;
    if (t?.id) {
      out.ticketId = t.id;
      await db().from("quest_completions").update({ ticket_id: t.id }).eq("fan_id", fan.id).eq("quest_id", quest.id).eq("period", period);
    } else {
      const { data: reward } = await db().from("rewards").select("fallback_points, name").eq("id", quest.reward_id).maybeSingle();
      const pts = reward?.fallback_points ?? 0;
      if (pts > 0) {
        out.fallbackPoints = pts;
        await db().rpc("award", { p_fan: fan.id, p_xp: 0, p_points: pts, p_reason: `Prize ran out: ${reward?.name ?? "reward"}`, p_ref: quest.id });
      }
    }
  }

  // Streak: one more day if the last quest day was yesterday, restart otherwise.
  const day = today();
  if (fan.last_quest_day !== day) {
    const yesterday = today(new Date(Date.now() - 86400000));
    await db().from("fans").update({ streak: fan.last_quest_day === yesterday ? fan.streak + 1 : 1, last_quest_day: day }).eq("id", fan.id);
  }
  await db().from("feed").insert({
    event_id: quest.event_id, kind: "quest", first_name: fan.first_name || "Someone", colour: fan.colour,
    text: `finished ${quest.title}`, meta: { quest_id: quest.id, xp: quest.xp, brand: quest.brand } as NonNullable<Json>,
  });
  await db().from("inbox").insert({
    fan_id: fan.id, kind: "reward", title: `${quest.title} done`,
    body: out.ticketId ? "Your prize is held for you. Show the code at the stand." : `+${quest.xp} XP and ${quest.points + (out.fallbackPoints ?? 0)} points.`,
    href: out.ticketId ? `/rewards/ticket?id=${out.ticketId}` : "/rewards",
  });
  return out;
}

/** Moderation: a reviewer approves a completion that was waiting in the queue. */
export async function approveCompletion(completionId: string, staffId: string): Promise<Outcome | null> {
  const { data: c } = await db().from("completions").update({ status: "passed", reviewed_by: staffId, reviewed_at: new Date().toISOString() })
    .eq("id", completionId).eq("status", "review").select("*").maybeSingle();
  if (!c) return null;
  const [{ data: step }, { data: quest }, { data: fan }] = await Promise.all([
    db().from("quest_steps").select("*").eq("id", c.step_id).single(),
    db().from("quests").select("*").eq("id", c.quest_id).single(),
    db().from("fans").select("*").eq("id", c.fan_id).single(),
  ]);
  if (!step || !quest || !fan) return null;
  const settled = await settle(fan, quest, step, c.period);
  await db().from("inbox").insert({ fan_id: fan.id, kind: "review", title: "Your proof was approved", body: `${step.title}: +${step.xp} XP.`, href: "/history" });
  return { status: "passed", stepId: step.id, questId: quest.id, completionId: c.id, ...settled };
}

export async function rejectCompletion(completionId: string, staffId: string, reason = "not_verified"): Promise<boolean> {
  const { data: c } = await db().from("completions").update({ status: "rejected", reason, reviewed_by: staffId, reviewed_at: new Date().toISOString() })
    .eq("id", completionId).eq("status", "review").select("fan_id, step_id").maybeSingle();
  if (!c) return false;
  await db().from("inbox").insert({ fan_id: c.fan_id, kind: "review", title: "Your proof was not accepted", body: "You can try the step again.", href: "/quests" });
  return true;
}

/** Private proof uploads (photos, clips) go to the `proofs` bucket; returns the storage path. */
export async function uploadProof(fanId: string, file: File): Promise<string | null> {
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "jpg";
  const path = `${fanId}/${Date.now()}.${ext}`;
  const { error } = await db().storage.from("proofs").upload(path, file, { contentType: file.type || "image/jpeg", upsert: false });
  return error ? null : path;
}

export async function proofUrl(path: string | null | undefined): Promise<string | null> {
  if (!path) return null;
  const { data } = await db().storage.from("proofs").createSignedUrl(path, 3600);
  return data?.signedUrl ?? null;
}
