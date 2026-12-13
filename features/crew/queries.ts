import "server-only";
import { db } from "@/lib/supabase/admin";
import type { Place, Reward, Staff, Ticket } from "@/lib/types";
import { dayOf } from "./ui";

const NONE = "00000000-0000-0000-0000-000000000000";

export type Scan = { code: string; firstName: string; colour: string; reward: string; at: string | null; by: string | null };
export type StandData = {
  crew: { id: string; name: string; role: string; standCode: string };
  place: Place | null;
  rewards: (Reward & { handedToday: number })[];
  stock: number;
  total: number;
  held: number;
  scansToday: number;
  scansAll: number;
  last10: number;
  lastScans: Scan[];
  byHour: { hour: string; n: number }[];
  team: { id: string; name: string; role: string; scans: number }[];
};

/** Everything the crew screens show about the stand of the signed-in crew member. */
export async function standData(crew: Staff, lastN = 6): Promise<StandData> {
  const pid = crew.stand_place_id ?? NONE;
  const [place, rewards, redeemed, team] = await Promise.all([
    db().from("places").select("*").eq("id", pid).maybeSingle(),
    db().from("rewards").select("*").eq("pickup_place_id", pid).order("sort"),
    db().from("tickets").select("*").eq("status", "redeemed").eq("stand", crew.stand_code ?? "").order("redeemed_at", { ascending: false }).limit(1000),
    db().from("staff").select("id, name, role").eq("stand_place_id", pid).in("role", ["crew", "crew_lead"]).order("name"),
  ]);
  const tickets: Ticket[] = redeemed.data ?? [];
  const today = dayOf(new Date());
  const todays = tickets.filter((t) => t.redeemed_at && dayOf(t.redeemed_at) === today);
  const last = tickets.slice(0, lastN);
  const [fans, names] = await Promise.all([
    last.length ? db().from("fans").select("id, first_name, colour").in("id", last.map((t) => t.fan_id)) : null,
    last.length ? db().from("rewards").select("id, name").in("id", last.map((t) => t.reward_id)) : null,
  ]);
  const fanOf = new Map((fans?.data ?? []).map((f) => [f.id, f]));
  const nameOf = new Map((names?.data ?? []).map((r) => [r.id, r.name]));
  const hours = new Map<string, number>();
  for (const t of todays) {
    const h = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Bucharest", hour: "2-digit", hour12: false }).format(new Date(t.redeemed_at!));
    hours.set(h, (hours.get(h) ?? 0) + 1);
  }
  const rw = (rewards.data ?? []).map((r) => ({ ...r, handedToday: todays.filter((t) => t.reward_id === r.id).length }));
  return {
    crew: { id: crew.id, name: crew.name, role: crew.role, standCode: crew.stand_code ?? "" },
    place: place.data ?? null,
    rewards: rw,
    stock: rw.reduce((s, r) => s + (r.stock ?? 0), 0),
    total: rw.reduce((s, r) => s + (r.stock_total ?? 0), 0),
    held: rw.reduce((s, r) => s + (r.held ?? 0), 0),
    scansToday: todays.length,
    scansAll: tickets.length,
    last10: todays.filter((t) => Date.now() - new Date(t.redeemed_at!).getTime() < 10 * 60 * 1000).length,
    lastScans: last.map((t) => ({
      code: t.code,
      firstName: fanOf.get(t.fan_id)?.first_name || "Fan",
      colour: fanOf.get(t.fan_id)?.colour || "#4cd3ff",
      reward: nameOf.get(t.reward_id) ?? "Reward",
      at: t.redeemed_at,
      by: t.redeemed_by,
    })),
    byHour: [...hours.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([hour, n]) => ({ hour, n })),
    team: (team.data ?? []).map((s) => ({ ...s, scans: todays.filter((t) => t.redeemed_by === s.name || t.redeemed_by === s.id).length })),
  };
}

export type TicketView = {
  code: string;
  status: string;
  firstName: string;
  colour: string;
  reward: string;
  quest: string | null;
  source: string;
  stockLeft: number | null;
  redeemedAt: string | null;
  redeemedBy: string | null;
  stand: string | null;
  expiresAt: string | null;
} | null;

/** A ticket by its code, with the reward and the fan's first name (never more than that). */
export async function ticketByCode(code: string): Promise<TicketView> {
  if (!code) return null;
  const { data: t } = await db().from("tickets").select("*").eq("code", code).maybeSingle();
  if (!t) return null;
  const [reward, fan, quest] = await Promise.all([
    db().from("rewards").select("name, stock").eq("id", t.reward_id).maybeSingle(),
    db().from("fans").select("first_name, colour").eq("id", t.fan_id).maybeSingle(),
    t.quest_id ? db().from("quests").select("title").eq("id", t.quest_id).maybeSingle() : null,
  ]);
  // redeemed_by holds the crew member's name; older rows hold the staff id.
  let by = t.redeemed_by;
  if (by && /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(by)) {
    by = (await db().from("staff").select("name").eq("id", by).maybeSingle()).data?.name ?? null;
  }
  return {
    code: t.code,
    status: t.status,
    firstName: fan.data?.first_name || "Fan",
    colour: fan.data?.colour || "#4cd3ff",
    reward: reward.data?.name ?? "Reward",
    quest: quest?.data?.title ?? null,
    source: t.source,
    stockLeft: reward.data?.stock ?? null,
    redeemedAt: t.redeemed_at,
    redeemedBy: by,
    stand: t.stand,
    expiresAt: t.expires_at,
  };
}

/** Demo helper on the crew sign-in: the seeded stand codes with their PINs. */
export async function crewHints() {
  const { data } = await db().from("staff").select("name, role, stand_code, pin").in("role", ["crew", "crew_lead"]).not("stand_code", "is", null).order("stand_code");
  return (data ?? []).map((s) => ({ name: s.name, role: s.role, code: s.stand_code ?? "", pin: s.pin ?? "" }));
}
