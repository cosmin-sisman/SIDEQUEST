import "server-only";
import { db } from "@/lib/supabase/admin";
import { currentEvent } from "@/lib/session";
import type { Staff } from "@/lib/types";
import { dayOf } from "@/features/crew/ui";

const NONE = ["00000000-0000-0000-0000-000000000000"];

export type BrandData = {
  brand: string;
  eventName: string;
  day: string;
  quests: { id: string; title: string; status: string; form: string; img: string | null; summary: string | null; steps: number; started: number; finished: number }[];
  rewards: { id: string; name: string; stock: number; total: number; held: number; issued: number; redeemed: number }[];
  kpis: { reach: number; started: number; finished: number; issued: number; redeemed: number; rate: number; stock: number; total: number };
  daily: { day: string; completions: number; redeemed: number }[];
  places: { name: string; n: number }[];
  crew: string[];
  standDensity: string | null;
};

/** Which brand this staff member looks at: their own, or (owners / organizers) ?brand= or the first partner brand. */
export async function resolveBrand(staff: Staff, param?: string): Promise<string> {
  if (staff.role === "brand" && staff.brand) return staff.brand;
  if (param) return param;
  if (staff.brand) return staff.brand;
  const { data } = await db().from("quests").select("brand").not("brand", "is", null).order("brand").limit(50);
  const brands = [...new Set((data ?? []).map((q) => q.brand as string))];
  return brands.find((b) => b === "Brisa") ?? brands[0] ?? "Partner";
}

export async function brandData(staff: Staff, param?: string): Promise<BrandData> {
  const [brand, event] = await Promise.all([resolveBrand(staff, param), currentEvent()]);
  const [quests, rewards, stands] = await Promise.all([
    db().from("quests").select("id, title, status, form, img, summary, created_at").eq("brand", brand).eq("event_id", event.id).order("created_at", { ascending: false }),
    db().from("rewards").select("id, name, stock, stock_total, held").eq("brand", brand),
    db().from("places").select("id, name, density").eq("brand", brand),
  ]);
  const qids = (quests.data ?? []).map((q) => q.id);
  const rids = (rewards.data ?? []).map((r) => r.id);
  const pids = (stands.data ?? []).map((p) => p.id);
  const [steps, comps, done, tickets, crew] = await Promise.all([
    db().from("quest_steps").select("id, quest_id, place_id").in("quest_id", qids.length ? qids : NONE),
    db().from("completions").select("fan_id, quest_id, step_id, created_at").in("quest_id", qids.length ? qids : NONE).eq("status", "passed").limit(5000),
    db().from("quest_completions").select("fan_id, quest_id").in("quest_id", qids.length ? qids : NONE).limit(5000),
    db().from("tickets").select("reward_id, status, redeemed_at").in("reward_id", rids.length ? rids : NONE).limit(5000),
    db().from("staff").select("name").in("stand_place_id", pids.length ? pids : NONE).in("role", ["crew", "crew_lead"]),
  ]);
  const C = comps.data ?? [];
  const T = tickets.data ?? [];
  const placeIds = [...new Set((steps.data ?? []).map((s) => s.place_id).filter(Boolean))] as string[];
  const places = placeIds.length ? (await db().from("places").select("id, name").in("id", placeIds)).data ?? [] : [];
  const placeOfStep = new Map((steps.data ?? []).map((s) => [s.id, s.place_id]));
  const placeName = new Map(places.map((p) => [p.id, p.name]));
  const byPlace = new Map<string, number>();
  for (const c of C) {
    const name = placeName.get(placeOfStep.get(c.step_id) ?? "");
    if (name) byPlace.set(name, (byPlace.get(name) ?? 0) + 1);
  }
  const days: string[] = [];
  for (let i = 6; i >= 0; i--) days.push(dayOf(new Date(Date.now() - i * 86400000)));
  const redeemed = T.filter((t) => t.status === "redeemed");
  const stock = (rewards.data ?? []).reduce((s, r) => s + (r.stock ?? 0), 0);
  const total = (rewards.data ?? []).reduce((s, r) => s + (r.stock_total ?? 0), 0);
  return {
    brand,
    eventName: event.name,
    day: new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Bucharest", weekday: "long", day: "numeric", month: "long" }).format(new Date()),
    quests: (quests.data ?? []).map((q) => ({
      id: q.id, title: q.title, status: q.status, form: q.form, img: q.img, summary: q.summary,
      steps: (steps.data ?? []).filter((s) => s.quest_id === q.id).length,
      started: new Set(C.filter((c) => c.quest_id === q.id).map((c) => c.fan_id)).size,
      finished: (done.data ?? []).filter((d) => d.quest_id === q.id).length,
    })),
    rewards: (rewards.data ?? []).map((r) => ({
      id: r.id, name: r.name, stock: r.stock ?? 0, total: r.stock_total ?? 0, held: r.held ?? 0,
      issued: T.filter((t) => t.reward_id === r.id).length,
      redeemed: redeemed.filter((t) => t.reward_id === r.id).length,
    })),
    kpis: {
      reach: new Set(C.map((c) => c.fan_id)).size,
      started: new Set(C.map((c) => `${c.fan_id}:${c.quest_id}`)).size,
      finished: (done.data ?? []).length,
      issued: T.length,
      redeemed: redeemed.length,
      rate: T.length ? Math.round((redeemed.length / T.length) * 100) : 0,
      stock, total,
    },
    daily: days.map((d) => ({
      day: d,
      completions: C.filter((c) => dayOf(c.created_at) === d).length,
      redeemed: redeemed.filter((t) => t.redeemed_at && dayOf(t.redeemed_at) === d).length,
    })),
    places: [...byPlace.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, n]) => ({ name, n })),
    crew: (crew.data ?? []).map((s) => s.name),
    standDensity: stands.data?.[0]?.density ?? null,
  };
}

export type BuilderData = { brand: string; eventName: string; organizer: string; places: { id: string; name: string; kind: string }[] };

export async function builderData(staff: Staff, param?: string): Promise<BuilderData> {
  const [brand, event] = await Promise.all([resolveBrand(staff, param), currentEvent()]);
  const { data } = await db().from("places").select("id, name, kind").eq("event_id", event.id).order("name");
  return { brand, eventName: event.name, organizer: event.organizer ?? "the organizer", places: data ?? [] };
}

export type ArtistData = {
  artist: string;
  eventName: string;
  day: string;
  sets: { id: string; stage: string | null; startsAt: string | null; endsAt: string | null; img: string | null; genre: string | null }[];
  quest: { id: string; title: string; summary: string | null; xp: number; points: number; stepId: string } | null;
  active: { id: string; title: string; startsAt: string; endsAt: string; caught: number } | null;
  past: { id: string; title: string; startsAt: string; caught: number }[];
};

export async function artistData(staff: Staff, param?: string): Promise<ArtistData> {
  const event = await currentEvent();
  let artist = (staff.role === "artist" ? staff.artist : param || staff.artist) ?? "";
  if (!artist) {
    const first = await db().from("schedule").select("artist").eq("event_id", event.id).order("starts_at").limit(1).maybeSingle();
    artist = first.data?.artist ?? "Artist";
  }
  const now = new Date().toISOString();
  const [sets, steps, moments] = await Promise.all([
    db().from("schedule").select("id, stage, starts_at, ends_at, img, genre").eq("artist", artist).order("starts_at"),
    db().from("quest_steps").select("id, quest_id").eq("proof_type", "live_moment"),
    db().from("live_moments").select("id, title, starts_at, ends_at, quest_id").eq("artist", artist).order("starts_at", { ascending: false }).limit(6),
  ]);
  const stepIds = (steps.data ?? []).map((s) => s.quest_id);
  const { data: quests } = await db().from("quests").select("id, title, summary, xp, points").eq("event_id", event.id).eq("status", "live").in("id", stepIds.length ? stepIds : NONE).order("sort").limit(1);
  const quest = quests?.[0] ?? null;
  const stepId = quest ? (steps.data ?? []).find((s) => s.quest_id === quest.id)?.id ?? "" : "";
  const M = moments.data ?? [];
  const counts = await Promise.all(
    M.map(async (m) => {
      const step = (steps.data ?? []).find((s) => s.quest_id === m.quest_id)?.id;
      if (!step) return 0;
      const { count } = await db().from("completions").select("id", { count: "exact", head: true }).eq("step_id", step).eq("status", "passed").gte("created_at", m.starts_at).lte("created_at", m.ends_at);
      return count ?? 0;
    }),
  );
  const rows = M.map((m, i) => ({ id: m.id, title: m.title, startsAt: m.starts_at, endsAt: m.ends_at, caught: counts[i] }));
  const active = rows.find((m) => m.startsAt <= now && m.endsAt >= now) ?? null;
  return {
    artist,
    eventName: event.name,
    day: new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Bucharest", weekday: "long" }).format(new Date()),
    sets: (sets.data ?? []).map((s) => ({ id: s.id, stage: s.stage, startsAt: s.starts_at, endsAt: s.ends_at, img: s.img, genre: s.genre })),
    quest: quest ? { ...quest, stepId } : null,
    active,
    past: rows.filter((m) => m.id !== active?.id),
  };
}
