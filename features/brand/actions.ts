"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/supabase/admin";
import { ARTIST_ROLES, BRAND_ROLES, currentEvent, requireStaff } from "@/lib/session";
import { resolveBrand } from "./queries";

export type BuilderState = { error?: string } | null;

const PROOFS = ["qr_scan", "hidden_code", "crew_scan", "gps_geofence", "photo_ai", "limited_drop", "partner_payment", "timed_quiz", "live_moment"];
const CODED = ["qr_scan", "hidden_code", "crew_scan", "nfc_tap", "photo_clue"];
const rand = (n: number) => Array.from({ length: n }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 32) || "quest";

/** A partner submits a quest: reward + quest (pending) + one step. The organiser approves it in the console. */
export async function createBrandQuest(_prev: BuilderState, fd: FormData): Promise<BuilderState> {
  const staff = await requireStaff(BRAND_ROLES);
  const brand = await resolveBrand(staff, String(fd.get("brand") ?? "") || undefined);
  const title = String(fd.get("title") ?? "").trim();
  const summary = String(fd.get("summary") ?? "").trim();
  const proof = String(fd.get("proof_type") ?? "");
  const form = ["collection", "daily", "weekly"].includes(String(fd.get("form"))) ? String(fd.get("form")) : "collection";
  const placeId = String(fd.get("place_id") ?? "") || null;
  const xp = Math.max(0, Math.min(500, Math.round(Number(fd.get("xp") ?? 0))));
  const points = Math.max(0, Math.min(500, Math.round(Number(fd.get("points") ?? 0))));
  const prize = String(fd.get("prize") ?? "").trim();
  const stock = Math.max(0, Math.min(100000, Math.round(Number(fd.get("stock") ?? 0))));
  const fallback = Math.max(0, Math.min(1000, Math.round(Number(fd.get("fallback") ?? 0))));
  const starts = String(fd.get("starts_at") ?? "");
  const ends = String(fd.get("ends_at") ?? "");
  if (title.length < 3) return { error: "Give the quest a name of at least 3 characters." };
  if (!summary) return { error: "Write one line that fans will read." };
  if (!PROOFS.includes(proof)) return { error: "Pick how fans prove it." };
  if (!prize || stock < 1) return { error: "Name the prize and set a stock of at least 1." };
  if (starts && ends && new Date(ends) <= new Date(starts)) return { error: "The end has to be after the start." };

  // Timed quiz: three questions, three options each, the index of the right one (the shape lib/engine.ts verify reads).
  let quiz: Record<string, any> | null = null;
  if (proof === "timed_quiz") {
    const questions = [1, 2, 3].map((n) => ({
      q: String(fd.get(`q${n}`) ?? "").trim(),
      options: [1, 2, 3].map((o) => String(fd.get(`q${n}_o${o}`) ?? "").trim()),
      answer: Math.max(0, Math.min(2, Math.round(Number(fd.get(`q${n}_answer`) ?? 0)))),
    }));
    if (questions.some((q) => !q.q || q.options.some((o) => !o))) return { error: "Write the three questions, each with three options, and mark the right one." };
    const seconds = Math.max(15, Math.min(300, Math.round(Number(fd.get("quiz_seconds") ?? 60))));
    quiz = { seconds, pass: 2, questions };
  }

  const event = await currentEvent();
  const id = `${slug(brand)}-${slug(title)}-${rand(4).toLowerCase()}`;
  const reward = await db().from("rewards").insert({
    id: `r-${id}`, name: prize, description: `Prize of ${title}`, kind: "prize", status: "live", brand, event_id: event.id,
    stock, stock_total: stock, held: 0, fallback_points: fallback, pickup_place_id: placeId,
  }).select("id").single();
  if (reward.error) return { error: `The prize could not be saved: ${reward.error.message}` };
  const quest = await db().from("quests").insert({
    id: `q-${id}`, event_id: event.id, title, summary, form, brand, xp, points, reward_id: reward.data.id, status: "pending", created_by: staff.id,
    starts_at: starts ? new Date(starts).toISOString() : null, ends_at: ends ? new Date(ends).toISOString() : null,
  }).select("id").single();
  if (quest.error) {
    await db().from("rewards").delete().eq("id", reward.data.id);
    return { error: `The quest could not be saved: ${quest.error.message}` };
  }
  const config: Record<string, any> = quiz ?? (CODED.includes(proof) ? { code: `${rand(3)}-${rand(3)}` } : proof === "limited_drop" ? { capacity: stock } : proof === "photo_ai" ? { pass: 0.8, review: 0.6 } : {});
  const step = await db().from("quest_steps").insert({ id: `s-${id}-1`, quest_id: quest.data.id, idx: 1, title, summary, proof_type: proof, place_id: placeId, xp: 0, config });
  if (step.error) {
    await db().from("quests").delete().eq("id", quest.data.id);
    await db().from("rewards").delete().eq("id", reward.data.id);
    return { error: `The step could not be saved: ${step.error.message}` };
  }
  revalidatePath("/brand");
  revalidatePath("/console/quests");
  redirect("/brand?sent=1");
}

/** The artist starts a live moment: fans in the crowd can claim it until it ends. */
export async function startMoment(fd: FormData) {
  const staff = await requireStaff(ARTIST_ROLES);
  const title = String(fd.get("title") ?? "").trim() || "Live moment";
  const minutes = Math.max(1, Math.min(60, Math.round(Number(fd.get("minutes") ?? 2))));
  const artist = String(fd.get("artist") ?? "") || staff.artist || staff.name;
  const questId = String(fd.get("quest_id") ?? "") || null;
  const event = await currentEvent();
  const now = new Date();
  const { data: running } = await db().from("live_moments").select("id").eq("artist", artist).lte("starts_at", now.toISOString()).gte("ends_at", now.toISOString()).limit(1);
  if (!running?.length) {
    const { error } = await db().from("live_moments").insert({
      event_id: event.id, quest_id: questId, artist, title, started_by: staff.id,
      starts_at: now.toISOString(), ends_at: new Date(now.getTime() + minutes * 60000).toISOString(),
    });
    if (!error) {
      await db().from("feed").insert({ event_id: event.id, kind: "live", first_name: artist, colour: "#ff5b3a", text: `started a live moment: ${title}`, meta: { quest_id: questId, minutes } });
    }
  }
  revalidatePath("/artist");
  revalidatePath("/wall");
}

export async function endMoment(fd: FormData) {
  await requireStaff(ARTIST_ROLES);
  const id = String(fd.get("id") ?? "");
  if (id) await db().from("live_moments").update({ ends_at: new Date().toISOString() }).eq("id", id).gte("ends_at", new Date().toISOString());
  revalidatePath("/artist");
  revalidatePath("/wall");
}
