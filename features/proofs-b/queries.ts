import "server-only";
import { redirect } from "next/navigation";
import QRCode from "qrcode";
import { db } from "@/lib/supabase/admin";
import { media } from "@/lib/media";
import { questHref } from "@/lib/routes";
import { levelFor } from "@/lib/levels";
import { loadProof, type ProofData } from "@/features/proofs/load";
import type { Base } from "./shell";

const cap = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s);

/** Load a proof screen; a step that is already done goes back to its quest, one in review to the list. */
export async function openProof(proofType: string, stepId?: string): Promise<ProofData & { base: Base }> {
  const d = await loadProof(proofType, stepId);
  if (d.state === "passed") redirect(questHref(d.quest));
  if (d.state === "review") redirect("/quests");
  const total = d.steps.length;
  const base: Base = {
    stepId: d.step.id,
    back: questHref(d.quest),
    chip: total > 1 ? `Step ${d.stepNumber} of ${total}` : cap(d.quest.form),
    formLabel: cap(d.quest.form),
    questTitle: d.quest.title,
    questImg: media(d.quest.img ?? d.step.img),
    title: d.step.title ?? d.quest.title,
    summary: d.step.summary ?? "",
    xp: d.step.xp ?? 0,
    place: d.place?.name ?? null,
    reward: d.reward?.name ?? null,
  };
  return { ...d, base };
}

/** Places of the event, as options for the photo clue. */
export async function eventPlaces(eventId: string | null) {
  let q = db().from("places").select("id, name, kind").order("name");
  if (eventId) q = q.eq("event_id", eventId);
  const { data } = await q;
  return (data ?? []).map((p) => ({ id: p.id, name: p.name, kind: p.kind ?? "" }));
}

/** The live moment of a quest that is on now, and the next one that is planned. */
export async function liveFor(questId: string) {
  const now = new Date().toISOString();
  const { data } = await db().from("live_moments").select("id, title, artist, starts_at, ends_at").eq("quest_id", questId).gte("ends_at", now).order("starts_at");
  const rows = data ?? [];
  return {
    live: rows.find((r) => r.starts_at <= now) ?? null,
    next: rows.find((r) => r.starts_at > now) ?? null,
    now0: Date.now(),
  };
}

/** How many of a limited drop are left: capacity minus the fans who already passed the step. */
export async function dropLeft(stepId: string, capacity: number) {
  const { count } = await db().from("completions").select("id", { count: "exact", head: true }).eq("step_id", stepId).eq("status", "passed");
  return Math.max(0, capacity - (count ?? 0));
}

/** Friends of a fan: name, level, colour. */
export async function friendsOf(fanId: string) {
  const { data: links } = await db().from("friendships").select("friend_id").eq("fan_id", fanId);
  const ids = (links ?? []).map((l) => l.friend_id);
  if (!ids.length) return [];
  const { data } = await db().from("fans").select("id, first_name, last_name, colour, xp").in("id", ids).order("first_name");
  return (data ?? []).map((f) => ({
    id: f.id,
    name: f.first_name ?? "Fan",
    initial: (f.first_name?.[0] ?? "?").toUpperCase(),
    colour: f.colour ?? "#4cd3ff",
    level: levelFor(f.xp ?? 0).name,
  }));
}

/** The fan's own invite code as an SVG QR (dark on the cream card), as an image source. */
export async function qrSvg(code: string) {
  if (!code) return "";
  const svg = await QRCode.toString(code, { type: "svg", margin: 0, width: 150, color: { dark: "#100c24", light: "#0000" } });
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
