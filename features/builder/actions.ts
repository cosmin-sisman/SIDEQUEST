"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/supabase/admin";
import { consoleEvent, requireStaff } from "@/lib/session";
import { obj, type Quest } from "@/lib/types";
import { FORMS, PROOF_NAME, configFields, parseOptions, parseQuestions, problems, wiz } from "./shared";

const ROLES = ["owner", "organizer", "moderator", "brand"];
const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const num = (fd: FormData, k: string, d = 0) => {
  const x = Number(s(fd, k));
  return s(fd, k) !== "" && Number.isFinite(x) ? x : d;
};
const iso = (v: string) => {
  if (!v) return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
};
const slug = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "quest";
const rand = () => Math.random().toString(36).slice(2, 7);

/** The staff member and the draft they may edit (brand staff: only their own brand's quests). */
async function own(questId: string): Promise<{ staff: Awaited<ReturnType<typeof requireStaff>>; quest: Quest }> {
  const staff = await requireStaff(ROLES);
  const { data: quest } = await db().from("quests").select("*").eq("id", questId).maybeSingle();
  if (!quest || (staff.role === "brand" && quest.brand !== staff.brand)) redirect("/console/quests/new");
  return { staff, quest };
}

// QB1
export async function saveBasics(fd: FormData) {
  const staff = await requireStaff(ROLES);
  const event = await consoleEvent();
  const id = s(fd, "id");
  const title = s(fd, "title");
  if (!title) redirect(wiz("", id || null, id ? "&error=title" : "") || "/console/quests/new");
  const form = (FORMS as readonly string[]).includes(s(fd, "form")) ? s(fd, "form") : "daily";
  const row = {
    title,
    summary: s(fd, "summary") || null,
    story: s(fd, "story") || null,
    form,
    brand: staff.role === "brand" ? staff.brand : s(fd, "brand") || null,
    img: s(fd, "img") || null,
  };
  let questId = id;
  if (id) {
    await own(id);
    await db().from("quests").update(row).eq("id", id);
  } else {
    questId = `${slug(title)}-${rand()}`;
    const { error } = await db().from("quests").insert({ id: questId, event_id: event.id, status: "draft", created_by: staff.id, ...row });
    if (error) throw new Error(error.message);
  }
  revalidatePath("/console/quests");
  redirect(wiz("steps", questId));
}

// QB2
export async function addStep(fd: FormData) {
  const { quest } = await own(s(fd, "id"));
  const { data: last } = await db().from("quest_steps").select("idx").eq("quest_id", quest.id).order("idx", { ascending: false }).limit(1).maybeSingle();
  const idx = (last?.idx ?? 0) + 1;
  const stepId = `${quest.id}-s${rand()}`;
  const { error } = await db().from("quest_steps").insert({ id: stepId, quest_id: quest.id, idx, title: `Step ${idx}`, proof_type: "hidden_code", xp: 50, config: {} });
  if (error) throw new Error(error.message);
  revalidatePath("/console/quests/new/steps");
  redirect(wiz("proofs", quest.id, `&step=${encodeURIComponent(stepId)}&pick=1`));
}

export async function saveStep(fd: FormData) {
  const { quest } = await own(s(fd, "id"));
  const stepId = s(fd, "step");
  const intent = s(fd, "intent") || "save";
  const { data: steps } = await db().from("quest_steps").select("id, idx").eq("quest_id", quest.id).order("idx");
  const list = steps ?? [];
  const at = list.findIndex((x) => x.id === stepId);
  if (at < 0) return;
  if (intent === "remove") {
    const { error } = await db().from("quest_steps").delete().eq("id", stepId);
    if (!error) {
      const rest = list.filter((x) => x.id !== stepId);
      await Promise.all(rest.map((x, i) => (x.idx === i + 1 ? null : db().from("quest_steps").update({ idx: i + 1 }).eq("id", x.id))));
    }
  } else {
    await db().from("quest_steps").update({ title: s(fd, "title") || "Untitled step", summary: s(fd, "summary") || null, place_id: s(fd, "place_id") || null, xp: Math.max(0, Math.round(num(fd, "xp", 0))) }).eq("id", stepId);
    const to = intent === "up" ? at - 1 : intent === "down" ? at + 1 : at;
    if (to !== at && to >= 0 && to < list.length) {
      const order = [...list];
      const [moved] = order.splice(at, 1);
      order.splice(to, 0, moved);
      await Promise.all(order.map((x, i) => db().from("quest_steps").update({ idx: i + 1 }).eq("id", x.id)));
    }
  }
  revalidatePath("/console/quests/new/steps");
  if (intent === "proof") redirect(wiz("proofs", quest.id, `&step=${encodeURIComponent(stepId)}`));
}

// QBLib
export async function pickProof(fd: FormData) {
  const { quest } = await own(s(fd, "id"));
  const stepId = s(fd, "step");
  const type = s(fd, "type");
  if (!PROOF_NAME[type]) return;
  const { data: step } = await db().from("quest_steps").select("id, proof_type, config").eq("id", stepId).eq("quest_id", quest.id).maybeSingle();
  if (!step) redirect(wiz("steps", quest.id));
  await db().from("quest_steps").update({ proof_type: type, config: step.proof_type === type ? step.config : {} }).eq("id", stepId);
  redirect(wiz(configFields(type).length ? "proofs" : "steps", quest.id, configFields(type).length ? `&step=${encodeURIComponent(stepId)}` : ""));
}

/** Rows of the per-question editor: keeps questions that have a text and at least two options, and re-points the right answer. */
function questionsFromJson(json: string) {
  let rows: unknown = [];
  try { rows = JSON.parse(json); } catch { rows = []; }
  if (!Array.isArray(rows)) return [];
  return rows.flatMap((r: any) => {
    const q = String(r?.q ?? "").trim();
    const raw: string[] = Array.isArray(r?.options) ? r.options.map((o: unknown) => String(o ?? "").trim()) : [];
    const picked = raw[Number(r?.answer ?? 0)] ?? "";
    const options = raw.filter(Boolean).slice(0, 4);
    if (!q || options.length < 2) return [];
    return [{ q, options, answer: Math.max(0, options.indexOf(picked)) }];
  });
}
function optionsFromJson(json: string) {
  let rows: unknown = [];
  try { rows = JSON.parse(json); } catch { rows = []; }
  if (!Array.isArray(rows)) return [];
  return parseOptions(rows.map((r: any) => [String(r?.title ?? "").replace(/[|\n]/g, " ").trim(), String(r?.summary ?? "").replace(/[|\n]/g, " ").trim()].join(" | ")).join("\n"));
}

export async function saveProofConfig(fd: FormData) {
  const { quest } = await own(s(fd, "id"));
  const stepId = s(fd, "step");
  const { data: step } = await db().from("quest_steps").select("id, proof_type, config").eq("id", stepId).eq("quest_id", quest.id).maybeSingle();
  if (!step) redirect(wiz("steps", quest.id));
  const cfg: Record<string, any> = { ...obj(step.config) };
  for (const f of configFields(step.proof_type)) {
    const v = s(fd, `cfg_${f.key}`);
    if (f.key === "questions") cfg.questions = fd.has("cfg_questions_json") ? questionsFromJson(s(fd, "cfg_questions_json")) : parseQuestions(v);
    else if (f.key === "options") cfg.options = fd.has("cfg_options_json") ? optionsFromJson(s(fd, "cfg_options_json")) : parseOptions(v);
    else if (v === "") delete cfg[f.key];
    else cfg[f.key] = f.kind === "number" ? Number(v) : v;
  }
  if (step.proof_type === "timed_quiz") {
    if (!cfg.seconds) cfg.seconds = 60;
    if (!cfg.pass || cfg.pass > cfg.questions.length) cfg.pass = cfg.questions.length;
  }
  await db().from("quest_steps").update({ config: cfg }).eq("id", stepId);
  redirect(wiz("steps", quest.id));
}

// QB3
export async function saveRewards(fd: FormData) {
  const { quest } = await own(s(fd, "id"));
  const event = await consoleEvent();
  let rewardId: string | null = s(fd, "reward_id") || null;
  if (s(fd, "intent") === "create") {
    const name = s(fd, "new_name");
    if (name) {
      const stock = Math.max(0, Math.round(num(fd, "new_stock", 50)));
      rewardId = `${slug(name)}-${rand()}`;
      const { error } = await db().from("rewards").insert({
        id: rewardId, event_id: event.id, name, kind: "prize", brand: quest.brand, status: "live", stock, stock_total: stock, held: 0,
        pickup_place_id: s(fd, "new_pickup") || null, hold_minutes: Math.max(1, Math.round(num(fd, "new_hold", 30))), fallback_points: Math.max(0, Math.round(num(fd, "new_fallback", 0))),
      });
      if (error) throw new Error(error.message);
    }
  }
  await db().from("quests").update({ xp: Math.max(0, Math.round(num(fd, "xp", 0))), points: Math.max(0, Math.round(num(fd, "points", 0))), reward_id: rewardId }).eq("id", quest.id);
  revalidatePath("/console/quests/new/rewards");
  if (s(fd, "intent") !== "create") redirect(wiz("rules", quest.id));
}

// QB4
const TOGGLES = ["one_per_fan", "gps_check", "device_limit", "rate_limit", "manual_review"];
export async function saveRules(fd: FormData) {
  const { quest } = await own(s(fd, "id"));
  const anti: Record<string, boolean> = {};
  for (const t of TOGGLES) anti[t] = fd.get(`anti_${t}`) === "on";
  await db().from("quests").update({
    starts_at: iso(s(fd, "starts_at")),
    ends_at: iso(s(fd, "ends_at")),
    requires: { ...obj(quest.requires), level: s(fd, "req_level") || null, quest: s(fd, "req_quest") || null },
    anti_cheat: { ...obj(quest.anti_cheat), ...anti },
    on_fail: { ...obj(quest.on_fail), copy: s(fd, "fail_copy") || null, retries: Math.max(0, Math.round(num(fd, "fail_retries", 3))), cooldown_minutes: Math.max(0, Math.round(num(fd, "fail_cooldown", 0))) },
  }).eq("id", quest.id);
  redirect(wiz("review", quest.id));
}

// QB5
export async function finishQuest(fd: FormData) {
  const { staff, quest } = await own(s(fd, "id"));
  const home = staff.role === "brand" ? "/brand" : "/console/quests";
  if (s(fd, "intent") === "publish") {
    const { data: steps } = await db().from("quest_steps").select("title, proof_type, config, idx").eq("quest_id", quest.id).order("idx");
    if (problems(quest, steps ?? []).length) redirect(wiz("review", quest.id, "&error=1"));
    await db().from("quests").update({ status: staff.role === "brand" ? "pending" : "live", data: { ...obj(quest.data), review_note: null } }).eq("id", quest.id);
  } else if (quest.status !== "draft" && s(fd, "intent") === "draft") {
    await db().from("quests").update({ status: "draft" }).eq("id", quest.id);
  }
  revalidatePath("/console/quests");
  revalidatePath("/console/partners");
  revalidatePath("/quests");
  revalidatePath("/today");
  redirect(home);
}
