import "server-only";
import { db } from "@/lib/supabase/admin";
import { consoleEvent, getStaff } from "@/lib/session";
import { proofUrl } from "@/lib/engine";
import { levelFor } from "@/lib/levels";
import { obj, type EventRow, type Quest, type Reward, type Place, type FeedItem, type LiveMoment, type Staff } from "@/lib/types";

const TZ = "Europe/Bucharest";

/** The console event, or null when the database has no event yet (the shells must not crash). */
export async function safeEvent(): Promise<EventRow | null> {
  try {
    return await consoleEvent();
  } catch {
    return null;
  }
}

export function fmtRange(a: string | null, b: string | null): string {
  if (!a) return "No dates yet";
  const f = (d: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: TZ, ...o }).format(new Date(d));
  if (!b) return f(a, { day: "numeric", month: "long" });
  const sameMonth = f(a, { month: "long", year: "numeric" }) === f(b, { month: "long", year: "numeric" });
  return sameMonth ? `${f(a, { day: "numeric" })} to ${f(b, { day: "numeric", month: "long" })}` : `${f(a, { day: "numeric", month: "short" })} to ${f(b, { day: "numeric", month: "short" })}`;
}

export function ago(ts: string | null): string {
  if (!ts) return "";
  const s = Math.max(0, Math.round((Date.now() - new Date(ts).getTime()) / 1000));
  if (s < 60) return "now";
  if (s < 3600) return `${Math.floor(s / 60)} min`;
  if (s < 86400) return `${Math.floor(s / 3600)} h`;
  return `${Math.floor(s / 86400)} d`;
}

async function questIds(eventId: string): Promise<string[]> {
  const { data } = await db().from("quests").select("id").eq("event_id", eventId);
  return (data ?? []).map((q) => q.id);
}

export type ShellData = { staff: Staff | null; event: EventRow | null; pending: number; partners: number; review: number; flags: number };

export async function shellData(): Promise<ShellData> {
  const [staff, event] = await Promise.all([getStaff(), safeEvent()]);
  const out: ShellData = { staff, event, pending: 0, partners: 0, review: 0, flags: 0 };
  if (!event) return out;
  const ids = await questIds(event.id);
  const [p, r, f, pb] = await Promise.all([
    db().from("quests").select("id", { count: "exact", head: true }).eq("event_id", event.id).eq("status", "pending"),
    ids.length ? db().from("completions").select("id", { count: "exact", head: true }).eq("status", "review").in("quest_id", ids) : Promise.resolve({ count: 0 }),
    db().from("flags").select("id", { count: "exact", head: true }).eq("status", "open"),
    db().from("quests").select("id", { count: "exact", head: true }).eq("event_id", event.id).eq("status", "pending").not("brand", "is", null),
  ]);
  out.pending = p.count ?? 0;
  out.partners = pb.count ?? 0;
  out.review = r.count ?? 0;
  out.flags = f.count ?? 0;
  return out;
}

// ---------- events ----------
export type EventCard = EventRow & { quests: number; fans: number; dates: string; selected: boolean };

export async function eventsData(): Promise<{ events: EventCard[] }> {
  const [{ data: events }, { data: quests }, { data: done }, sel] = await Promise.all([
    db().from("events").select("*").order("starts_at", { ascending: true }),
    db().from("quests").select("id, event_id"),
    db().from("quest_completions").select("fan_id, quest_id"),
    safeEvent(),
  ]);
  const ev = new Map((quests ?? []).map((q) => [q.id, q.event_id]));
  return {
    events: (events ?? []).map((e) => ({
      ...e,
      quests: (quests ?? []).filter((q) => q.event_id === e.id).length,
      fans: new Set((done ?? []).filter((d) => ev.get(d.quest_id) === e.id).map((d) => d.fan_id)).size,
      dates: fmtRange(e.starts_at, e.ends_at),
      selected: sel?.id === e.id,
    })),
  };
}

// ---------- overview ----------
export type OverviewData = {
  event: EventRow;
  kpis: { label: string; value: string; note: string }[];
  days: { label: string; n: number }[];
  hours: { label: string; n: number }[];
  prev: { label: string; n: number }[];
  top: { id: string; title: string; brand: string | null; img: string | null; n: number; status: string }[];
  feed: (FeedItem & { ago: string })[];
};

export async function overviewData(event: EventRow): Promise<OverviewData> {
  const ids = await questIds(event.id);
  const dayKey = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d);
  const todayKey = dayKey(new Date());
  const none = Promise.resolve({ data: [] as never[], count: 0 });
  const [quests, comps, review, flags, rewards, feed] = await Promise.all([
    db().from("quests").select("id, title, brand, img, status").eq("event_id", event.id),
    ids.length ? db().from("completions").select("fan_id, quest_id, created_at").eq("status", "passed").in("quest_id", ids).order("created_at", { ascending: false }).limit(5000) : none,
    ids.length ? db().from("completions").select("id", { count: "exact", head: true }).eq("status", "review").in("quest_id", ids) : none,
    db().from("flags").select("id", { count: "exact", head: true }).eq("status", "open"),
    db().from("rewards").select("id, stock, held").eq("event_id", event.id),
    db().from("feed").select("*").eq("event_id", event.id).order("created_at", { ascending: false }).limit(8),
  ]);
  const rids = (rewards.data ?? []).map((r) => r.id);
  const redeemed = rids.length ? await db().from("tickets").select("id", { count: "exact", head: true }).eq("status", "redeemed").in("reward_id", rids) : { count: 0 };
  const rows = comps.data ?? [];
  const today = rows.filter((c) => dayKey(new Date(c.created_at)) === todayKey);
  const days: { label: string; n: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const k = dayKey(d);
    days.push({ label: new Intl.DateTimeFormat("en-GB", { timeZone: TZ, weekday: "short" }).format(d), n: rows.filter((c) => dayKey(new Date(c.created_at)) === k).length });
  }
  const hourOf = (ts: string) => Number(new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", hour12: false }).format(new Date(ts)));
  const hours = Array.from({ length: 12 }, (_, i) => ({ label: String(i * 2).padStart(2, "0"), n: today.filter((c) => Math.floor(hourOf(c.created_at) / 2) === i).length }));
  const yKey = dayKey(new Date(Date.now() - 86400000));
  const yday = rows.filter((c) => dayKey(new Date(c.created_at)) === yKey);
  const prev = Array.from({ length: 12 }, (_, i) => ({ label: String(i * 2).padStart(2, "0"), n: yday.filter((c) => Math.floor(hourOf(c.created_at) / 2) === i).length }));
  const per = new Map<string, number>();
  for (const c of rows) per.set(c.quest_id, (per.get(c.quest_id) ?? 0) + 1);
  const qs = quests.data ?? [];
  const stock = (rewards.data ?? []).reduce((a, r) => a + Math.max(0, (r.stock ?? 0) - r.held), 0);
  const n = (v: number) => v.toLocaleString("en-GB");
  return {
    event,
    kpis: [
      { label: "Fans playing", value: n(new Set(rows.map((c) => c.fan_id)).size), note: "with a passed step" },
      { label: "Completions today", value: n(today.length), note: `${n(rows.length)} in total` },
      { label: "Quests live", value: n(qs.filter((q) => q.status === "live").length), note: `${n(qs.length)} quests in the event` },
      { label: "Prizes collected", value: n(redeemed.count ?? 0), note: `${n(stock)} left in stock` },
      { label: "Review queue", value: n(review.count ?? 0), note: "proofs waiting" },
      { label: "Open flags", value: n(flags.count ?? 0), note: "fraud signals" },
    ],
    days,
    hours,
    prev,
    top: qs.map((q) => ({ ...q, n: per.get(q.id) ?? 0 })).sort((a, b) => b.n - a.n).slice(0, 5),
    feed: (feed.data ?? []).map((f) => ({ ...f, ago: ago(f.created_at) })),
  };
}

// ---------- live ----------
export type LiveData = {
  event: EventRow;
  feed: (FeedItem & { ago: string })[];
  places: Place[];
  quests: Pick<Quest, "id" | "title" | "status" | "form" | "brand">[];
  alerts: (Pick<Reward, "id" | "name" | "stock" | "held" | "stock_total"> & { left: number })[];
  moment: LiveMoment | null;
  momentQuests: { id: string; title: string }[];
};

export async function liveData(event: EventRow): Promise<LiveData> {
  const ids = await questIds(event.id);
  const now = new Date().toISOString();
  const [feed, places, quests, rewards, moment, steps] = await Promise.all([
    db().from("feed").select("*").eq("event_id", event.id).order("created_at", { ascending: false }).limit(14),
    db().from("places").select("*").eq("event_id", event.id).order("name"),
    db().from("quests").select("id, title, status, form, brand").eq("event_id", event.id).in("status", ["live", "paused"]).order("sort"),
    db().from("rewards").select("id, name, stock, held, stock_total").eq("event_id", event.id).eq("status", "live"),
    db().from("live_moments").select("*").eq("event_id", event.id).lte("starts_at", now).gte("ends_at", now).order("starts_at", { ascending: false }).limit(1).maybeSingle(),
    ids.length ? db().from("quest_steps").select("quest_id").eq("proof_type", "live_moment").in("quest_id", ids) : Promise.resolve({ data: [] as { quest_id: string }[] }),
  ]);
  const { data: all } = await db().from("quests").select("id, title").eq("event_id", event.id);
  const mq = new Set((steps.data ?? []).map((s) => s.quest_id));
  return {
    event,
    feed: (feed.data ?? []).map((f) => ({ ...f, ago: ago(f.created_at) })),
    places: places.data ?? [],
    quests: quests.data ?? [],
    alerts: (rewards.data ?? [])
      .map((r) => ({ ...r, left: Math.max(0, (r.stock ?? 0) - r.held) }))
      .filter((r) => r.left <= Math.max(5, Math.round((r.stock_total ?? 0) * 0.2)))
      .sort((a, b) => a.left - b.left),
    moment: moment.data ?? null,
    momentQuests: (all ?? []).filter((q) => mq.has(q.id)),
  };
}

// ---------- quests ----------
export const QUEST_TABS = [
  ["", "All"], ["live", "Live"], ["pending", "In review"], ["draft", "Drafts"], ["paused", "Paused"], ["ended", "Ended"],
] as const;

export type QuestRow = Quest & { done: number; reward: string | null; stockLeft: number | null };
export type QuestsData = { event: EventRow; status: string; tabs: { key: string; label: string; n: number }[]; quests: QuestRow[]; total: number; live: number; q: string; form: string; forms: string[] };

export async function questsData(event: EventRow, status: string, q = "", form = ""): Promise<QuestsData> {
  const [{ data: quests }, { data: rewards }] = await Promise.all([
    db().from("quests").select("*").eq("event_id", event.id).order("sort").order("created_at"),
    db().from("rewards").select("id, name, stock, held").eq("event_id", event.id),
  ]);
  const qs = quests ?? [];
  const ids = qs.map((q) => q.id);
  const { data: done } = ids.length ? await db().from("quest_completions").select("quest_id").in("quest_id", ids).limit(5000) : { data: [] as { quest_id: string }[] };
  const per = new Map<string, number>();
  for (const d of done ?? []) per.set(d.quest_id, (per.get(d.quest_id) ?? 0) + 1);
  const rw = new Map((rewards ?? []).map((r) => [r.id, r]));
  const key = QUEST_TABS.some(([k]) => k === status) ? status : "";
  const needle = q.trim().toLowerCase();
  const forms = [...new Set(qs.map((x) => x.form).filter((x): x is NonNullable<typeof x> => !!x))].map(String).sort();
  const fkey = forms.includes(form) ? form : "";
  return {
    event,
    status: key,
    tabs: QUEST_TABS.map(([k, label]) => ({ key: k, label, n: k ? qs.filter((q) => q.status === k).length : qs.length })),
    q: q.trim(),
    form: fkey,
    forms,
    quests: qs.filter((x) => (!key || x.status === key) && (!fkey || String(x.form) === fkey) && (!needle || [x.title, x.brand, x.form].some((v) => String(v ?? "").toLowerCase().includes(needle)))).map((q) => {
      const r = q.reward_id ? rw.get(q.reward_id) : undefined;
      return { ...q, done: per.get(q.id) ?? 0, reward: r?.name ?? null, stockLeft: r ? Math.max(0, (r.stock ?? 0) - r.held) : null };
    }),
    total: qs.length,
    live: qs.filter((q) => q.status === "live").length,
  };
}

// ---------- rewards ----------
export type RewardRow = Reward & { collected: number; left: number; place: string | null };
export type InventoryData = { event: EventRow; rewards: RewardRow[]; places: { id: string; name: string }[]; images: string[]; brands: string[]; totals: { stock: number; held: number; collected: number } };

export async function inventoryData(event: EventRow): Promise<InventoryData> {
  const [{ data: rewards }, { data: places }, { data: imgs }] = await Promise.all([
    db().from("rewards").select("*").eq("event_id", event.id).order("sort").order("name"),
    db().from("places").select("id, name").eq("event_id", event.id).order("name"),
    db().from("rewards").select("img, brand"),
  ]);
  const rs = rewards ?? [];
  const rids = rs.map((r) => r.id);
  const { data: tickets } = rids.length ? await db().from("tickets").select("reward_id").eq("status", "redeemed").in("reward_id", rids).limit(5000) : { data: [] as { reward_id: string }[] };
  const per = new Map<string, number>();
  for (const t of tickets ?? []) per.set(t.reward_id, (per.get(t.reward_id) ?? 0) + 1);
  const pl = new Map((places ?? []).map((p) => [p.id, p.name]));
  const rows = rs.map((r) => ({ ...r, collected: per.get(r.id) ?? 0, left: Math.max(0, (r.stock ?? 0) - r.held), place: r.pickup_place_id ? pl.get(r.pickup_place_id) ?? null : null }));
  return {
    event,
    rewards: rows,
    places: places ?? [],
    images: [...new Set((imgs ?? []).map((r) => r.img).filter((x): x is string => !!x))],
    brands: [...new Set((imgs ?? []).map((r) => r.brand).filter((x): x is string => !!x))],
    totals: { stock: rows.reduce((a, r) => a + (r.stock ?? 0), 0), held: rows.reduce((a, r) => a + r.held, 0), collected: rows.reduce((a, r) => a + r.collected, 0) },
  };
}

// ---------- moderation ----------
export type ReviewItem = {
  id: string; fan: string; colour: string | null; quest: string; step: string; proofType: string; score: number | null;
  photo: string | null; link: string | null; status: string; reason: string | null; ago: string;
};
export type ModerationData = { event: EventRow; queue: ReviewItem[]; decided: ReviewItem[] };

export async function moderationData(event: EventRow): Promise<ModerationData> {
  const { data: quests } = await db().from("quests").select("id, title").eq("event_id", event.id);
  const ids = (quests ?? []).map((q) => q.id);
  if (!ids.length) return { event, queue: [], decided: [] };
  const [q, d] = await Promise.all([
    db().from("completions").select("*").eq("status", "review").in("quest_id", ids).order("created_at", { ascending: true }).limit(40),
    db().from("completions").select("*").not("reviewed_at", "is", null).in("quest_id", ids).order("reviewed_at", { ascending: false }).limit(8),
  ]);
  const rows = [...(q.data ?? []), ...(d.data ?? [])];
  const [{ data: fans }, { data: steps }] = await Promise.all([
    rows.length ? db().from("fans").select("id, first_name, last_name, colour").in("id", [...new Set(rows.map((r) => r.fan_id))]) : Promise.resolve({ data: [] as { id: string; first_name: string | null; last_name: string | null; colour: string | null }[] }),
    rows.length ? db().from("quest_steps").select("id, title, proof_type").in("id", [...new Set(rows.map((r) => r.step_id))]) : Promise.resolve({ data: [] as { id: string; title: string; proof_type: string }[] }),
  ]);
  const fm = new Map((fans ?? []).map((f) => [f.id, f]));
  const sm = new Map((steps ?? []).map((s) => [s.id, s]));
  const qm = new Map((quests ?? []).map((x) => [x.id, x.title]));
  const item = async (c: (typeof rows)[number]): Promise<ReviewItem> => {
    const f = fm.get(c.fan_id);
    const s = sm.get(c.step_id);
    const proof = obj(c.proof);
    return {
      id: c.id, fan: [f?.first_name, f?.last_name].filter(Boolean).join(" ") || "Fan", colour: f?.colour ?? null,
      quest: qm.get(c.quest_id) ?? c.quest_id, step: s?.title ?? c.step_id, proofType: s?.proof_type ?? "", score: c.score,
      photo: typeof proof.path === "string" ? await proofUrl(proof.path) : null, link: typeof proof.url === "string" ? proof.url : null,
      status: c.status, reason: c.reason, ago: ago(c.reviewed_at ?? c.created_at),
    };
  };
  return { event, queue: await Promise.all((q.data ?? []).map(item)), decided: await Promise.all((d.data ?? []).map(item)) };
}

// ---------- push ----------
export type PushMessage = { key: string; title: string; body: string | null; href: string | null; audience: string; sent: number; read: number; ago: string };
export type PushData = { event: EventRow; fans: number; levels: { name: string; n: number }[]; brandQuests: { id: string; title: string; brand: string }[]; history: PushMessage[] };

export async function pushData(event: EventRow): Promise<PushData> {
  const [{ data: fans }, { data: quests }, { data: inbox }] = await Promise.all([
    db().from("fans").select("id, xp").eq("status", "active").limit(5000),
    db().from("quests").select("id, title, brand").eq("event_id", event.id).not("brand", "is", null).order("title"),
    db().from("inbox").select("*").or("kind.eq.push,fan_id.is.null").order("created_at", { ascending: false }).limit(400),
  ]);
  const rows = inbox ?? [];
  const { data: reads } = rows.length ? await db().from("inbox_reads").select("inbox_id").in("inbox_id", rows.map((r) => r.id)).limit(5000) : { data: [] as { inbox_id: number }[] };
  const readN = new Map<number, number>();
  for (const r of reads ?? []) readN.set(r.inbox_id, (readN.get(r.inbox_id) ?? 0) + 1);
  const total = (fans ?? []).length;
  const groups = new Map<string, PushMessage>();
  for (const r of rows) {
    const key = `${r.title}|${r.created_at.slice(0, 19)}`;
    const g = groups.get(key) ?? { key, title: r.title, body: r.body, href: r.href, audience: r.fan_id ? "Segment" : "Everyone", sent: 0, read: 0, ago: ago(r.created_at) };
    g.sent += r.fan_id ? 1 : total;
    g.read += readN.get(r.id) ?? 0;
    groups.set(key, g);
  }
  const names = ["Bronze", "Silver", "Gold", "Platinum"];
  return {
    event,
    fans: total,
    levels: names.map((name) => ({ name, n: (fans ?? []).filter((f) => String((levelFor(f.xp) as { name?: string }).name ?? "") === name).length })),
    brandQuests: (quests ?? []).map((q) => ({ id: q.id, title: q.title, brand: q.brand ?? "" })),
    history: [...groups.values()].slice(0, 12),
  };
}
