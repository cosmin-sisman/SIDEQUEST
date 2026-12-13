import "server-only";
import { db } from "@/lib/supabase/admin";
import { currentEvent } from "@/lib/session";
import { getProgress, today } from "@/lib/engine";
import { questHref, stepHref } from "@/lib/routes";
import { fmt, initials, levelFor } from "@/lib/levels";
import type { EventRow, Fan, FeedItem, Place, Reward, ScheduleItem } from "@/lib/types";
import { ago, dateLabel, dayKey, dayLabel, hm, until, untilMidnight, weekday } from "./time";

export const FORM_LABEL: Record<string, string> = { daily: "Daily", weekly: "Weekly", chain: "Chain", collection: "Collection", season: "Season", team: "Team" };
export const FORM_PLURAL: Record<string, string> = { daily: "Daily", weekly: "Weekly", chain: "Chains", collection: "Collections", season: "Season", team: "Teams" };
export const FORM_ORDER = ["daily", "weekly", "chain", "collection", "team", "season"];

export type QuestCard = {
  id: string; title: string; summary: string; form: string; formLabel: string; brand: string | null; img: string | null;
  xp: number; points: number; featured: boolean; href: string;
  total: number; done: number; review: number; complete: boolean;
  state: "done" | "review" | "progress" | "new";
  /** state of this fan in words */
  line: string;
  /** form, brand, xp, points */
  meta: string;
  next: { title: string; href: string; proof: string } | null;
  reward: { id: string; name: string; left: number } | null;
  placeIds: string[];
};

type StepLite = { id: string; quest_id: string; idx: number; title: string; proof_type: string; place_id: string | null; xp: number };

/** Every live quest of the event with this fan's progress. */
export async function questCards(fanId: string, eventId: string): Promise<{ cards: QuestCard[]; steps: StepLite[] }> {
  const { data: quests } = await db().from("quests")
    .select("id,title,summary,form,brand,img,xp,points,reward_id,featured,sort")
    .eq("event_id", eventId).eq("status", "live").order("sort", { ascending: true, nullsFirst: false });
  const list = quests ?? [];
  const ids = list.length ? list.map((q) => q.id) : ["-"];
  const rewardIds = list.map((q) => q.reward_id).filter((x): x is string => !!x);
  const [stepsRes, rewardsRes, progress] = await Promise.all([
    db().from("quest_steps").select("id,quest_id,idx,title,proof_type,place_id,xp").in("quest_id", ids).order("idx"),
    db().from("rewards").select("id,name,stock,held").in("id", rewardIds.length ? rewardIds : ["-"]),
    getProgress(fanId),
  ]);
  const steps = stepsRes.data ?? [];
  const rewards = new Map((rewardsRes.data ?? []).map((r) => [r.id, r]));
  const cards = list.map((q): QuestCard => {
    const st = steps.filter((s) => s.quest_id === q.id);
    const done = st.filter((s) => progress.steps[s.id] === "passed").length;
    const review = st.filter((s) => progress.steps[s.id] === "review").length;
    const complete = !!progress.quests[q.id];
    const nextStep = complete ? undefined : st.find((s) => !progress.steps[s.id]);
    const state = complete ? "done" : review ? "review" : done ? "progress" : "new";
    const r = q.reward_id ? rewards.get(q.reward_id) : undefined;
    const formLabel = FORM_LABEL[q.form] ?? q.form;
    const line = complete
      ? q.form === "daily" ? "Done for today" : q.form === "weekly" ? "Done for this week" : "Done"
      : review ? "Waiting for review"
      : st.length > 1 ? `${done} of ${st.length} steps done${nextStep ? `. Next: ${nextStep.title}` : ""}`
      : q.summary ?? "Not started";
    return {
      id: q.id, title: q.title, summary: q.summary ?? "", form: q.form, formLabel, brand: q.brand, img: q.img, xp: q.xp, points: q.points,
      featured: q.featured, href: questHref(q), total: st.length, done, review, complete, state, line,
      meta: [formLabel, q.brand, q.xp > 0 ? `+${fmt(q.xp)} XP` : null, q.points ? `${fmt(q.points)} pts` : null].filter(Boolean).join(", "),
      next: nextStep ? { title: nextStep.title, href: stepHref(nextStep), proof: nextStep.proof_type } : null,
      reward: r ? { id: r.id, name: r.name, left: Math.max(0, (r.stock ?? 0) - (r.held ?? 0)) } : null,
      placeIds: st.map((s) => s.place_id).filter((x): x is string => !!x),
    };
  });
  return { cards, steps };
}

export type FanHead = { first: string; name: string; initial: string; colour: string; city: string | null; points: number; xp: number; streak: number; unread: number };
export type Show = { id: string; artist: string; stage: string; genre: string; img: string | null; time: string; end: string; day: string; status: "now" | "next" | ""; saved?: boolean };
export type FeedRow = { id: number; first: string; colour: string; text: string; ago: string };
export type EventHead = { id: string; name: string; img: string | null; when: string; status: string; city: string | null; venue: string | null };

async function unreadCount(fanId: string): Promise<number> {
  const [all, reads] = await Promise.all([
    db().from("inbox").select("id").or(`fan_id.eq.${fanId},fan_id.is.null`),
    db().from("inbox_reads").select("inbox_id").eq("fan_id", fanId),
  ]);
  const read = new Set((reads.data ?? []).map((r) => r.inbox_id));
  return (all.data ?? []).filter((i) => !read.has(i.id)).length;
}

export async function fanHead(fan: Fan): Promise<FanHead> {
  return {
    first: fan.first_name || "there", name: [fan.first_name, fan.last_name].filter(Boolean).join(" ") || "You", initial: initials(fan.first_name),
    colour: fan.colour || "#d4ff3a", city: fan.city, points: fan.points, xp: fan.xp, streak: fan.streak, unread: await unreadCount(fan.id),
  };
}

export function eventWhen(ev: EventRow): string {
  const now = Date.now();
  const s = ev.starts_at ? new Date(ev.starts_at).getTime() : null;
  const e = ev.ends_at ? new Date(ev.ends_at).getTime() : null;
  if (s && now < s) return `in ${until(ev.starts_at)}`;
  if (e && now > e) return "ended";
  if (s && e) return `day ${Math.floor((now - s) / 86400000) + 1} of ${Math.max(1, Math.ceil((e - s) / 86400000))}`;
  return ev.status === "live" ? "live now" : ev.status;
}

const eventHead = (ev: EventRow): EventHead => ({ id: ev.id, name: ev.name, img: ev.img, when: eventWhen(ev), status: ev.status, city: ev.city, venue: ev.venue });

function shows(rows: ScheduleItem[]): Show[] {
  const now = Date.now();
  const end = (r: ScheduleItem) => (r.ends_at ? new Date(r.ends_at).getTime() : r.starts_at ? new Date(r.starts_at).getTime() + 3600000 : 0);
  const sorted = [...rows].sort((a, b) => (a.starts_at ?? "").localeCompare(b.starts_at ?? ""));
  const nextStart = sorted.find((r) => r.starts_at && new Date(r.starts_at).getTime() > now)?.starts_at;
  return sorted.map((r) => {
    const st = r.starts_at ? new Date(r.starts_at).getTime() : 0;
    return {
      id: r.id, artist: r.artist, stage: r.stage ?? "", genre: r.genre ?? "", img: r.img, time: hm(r.starts_at), end: hm(r.ends_at),
      day: r.starts_at ? dayKey(r.starts_at) : "", status: st && st <= now && end(r) > now ? "now" : nextStart && r.starts_at === nextStart ? "next" : "",
    };
  });
}

async function liveMoment(eventId: string, cards: QuestCard[], steps: StepLite[]) {
  const now = new Date().toISOString();
  const { data } = await db().from("live_moments").select("*").eq("event_id", eventId).lte("starts_at", now).gte("ends_at", now).order("starts_at").limit(1).maybeSingle();
  if (!data) return null;
  const card = cards.find((c) => c.id === data.quest_id);
  const step = steps.find((s) => s.quest_id === data.quest_id && s.proof_type === "live_moment") ?? steps.find((s) => s.quest_id === data.quest_id);
  return { id: data.id, title: data.title, artist: data.artist, endsIn: until(data.ends_at), endsAt: hm(data.ends_at), href: step && card ? stepHref(step) : card ? card.href : "/quests" };
}
export type Live = NonNullable<Awaited<ReturnType<typeof liveMoment>>>;

const feedRows = (rows: FeedItem[]): FeedRow[] => rows.map((r) => ({ id: r.id, first: r.first_name || "Someone", colour: r.colour || "#4cd3ff", text: r.text, ago: ago(r.created_at) }));

export type TodayData = {
  fan: FanHead; level: ReturnType<typeof levelFor>; weekday: string; week: { label: string; state: "done" | "today" | "open" }[]; doneToday: boolean;
  featured: QuestCard | null; daily: QuestCard[]; resetIn: string; weekly: QuestCard[]; keep: QuestCard[]; live: Live | null;
  now: Show[]; next: Show[]; feed: FeedRow[]; event: EventHead;
};

export async function loadToday(fan: Fan): Promise<TodayData> {
  const ev = await currentEvent();
  const [{ cards, steps }, sched, feed, head] = await Promise.all([
    questCards(fan.id, ev.id),
    db().from("schedule").select("*").eq("event_id", ev.id).order("starts_at"),
    db().from("feed").select("*").eq("event_id", ev.id).order("created_at", { ascending: false }).limit(5),
    fanHead(fan),
  ]);
  const live = await liveMoment(ev.id, cards, steps);
  const all = shows(sched.data ?? []);
  // Streak dots for Monday..Sunday of this week.
  const t = today();
  const base = new Date(`${t}T12:00:00Z`);
  const dow = (base.getUTCDay() + 6) % 7;
  const last = fan.last_quest_day;
  const week = ["M", "T", "W", "T", "F", "S", "S"].map((label, i) => {
    const d = new Date(base.getTime() + (i - dow) * 86400000).toISOString().slice(0, 10);
    let done = false;
    if (last && fan.streak > 0) {
      const first = new Date(new Date(`${last}T12:00:00Z`).getTime() - (fan.streak - 1) * 86400000).toISOString().slice(0, 10);
      done = d >= first && d <= last;
    }
    return { label, state: done ? ("done" as const) : d === t ? ("today" as const) : ("open" as const) };
  });
  const featured = cards.find((c) => c.featured && !c.complete) ?? cards.find((c) => c.featured) ?? cards.find((c) => !c.complete) ?? null;
  return {
    fan: head, level: levelFor(fan.xp), weekday: weekday(new Date()), week, doneToday: last === t,
    featured, daily: cards.filter((c) => c.form === "daily" && c.id !== featured?.id), resetIn: untilMidnight(),
    weekly: cards.filter((c) => c.form === "weekly" && c.id !== featured?.id),
    keep: cards.filter((c) => ["chain", "collection", "team"].includes(c.form) && !c.complete && c.id !== featured?.id).sort((a, b) => b.done - a.done).slice(0, 4),
    live, now: all.filter((s) => s.status === "now"), next: all.filter((s) => s.status === "next"), feed: feedRows(feed.data ?? []), event: eventHead(ev),
  };
}

export type Chip = { label: string; href: string; on: boolean };
export type QuestsData = { fan: FanHead; event: EventHead; forms: Chip[]; brands: Chip[]; prize: Chip; groups: { form: string; title: string; note: string; cards: QuestCard[] }[]; total: number; filtered: boolean };

export async function loadQuests(fan: Fan, f: { form?: string; brand?: string; prize?: string }): Promise<QuestsData> {
  const ev = await currentEvent();
  const [{ cards }, head] = await Promise.all([questCards(fan.id, ev.id), fanHead(fan)]);
  const href = (o: { form?: string; brand?: string; prize?: string }) => {
    const p = new URLSearchParams();
    if (o.form) p.set("form", o.form);
    if (o.brand) p.set("brand", o.brand);
    if (o.prize) p.set("prize", "1");
    const s = p.toString();
    return s ? `/quests?${s}` : "/quests";
  };
  const presentForms = FORM_ORDER.filter((k) => cards.some((c) => c.form === k));
  const brandNames = [...new Set(cards.map((c) => c.brand).filter((b): b is string => !!b))].sort();
  const shown = cards.filter((c) => (!f.form || c.form === f.form) && (!f.brand || c.brand === f.brand) && (!f.prize || !!c.reward));
  const notes: Record<string, string> = { daily: "resets at midnight", weekly: "ends Sunday", chain: "steps in order, one big prize", collection: "any order", team: "with friends", season: "" };
  return {
    fan: head, event: eventHead(ev),
    forms: [{ label: "All", href: href({ brand: f.brand, prize: f.prize }), on: !f.form }, ...presentForms.map((k) => ({ label: FORM_PLURAL[k] ?? k, href: href({ ...f, form: k }), on: f.form === k }))],
    brands: brandNames.map((b) => ({ label: b, href: href({ ...f, brand: f.brand === b ? undefined : b }), on: f.brand === b })),
    prize: { label: "Has a prize", href: href({ ...f, prize: f.prize ? undefined : "1" }), on: !!f.prize },
    groups: FORM_ORDER.map((k) => ({ form: k, title: FORM_PLURAL[k] ?? k, note: notes[k] ?? "", cards: shown.filter((c) => c.form === k) })).filter((g) => g.cards.length),
    total: shown.length, filtered: !!(f.form || f.brand || f.prize),
  };
}

export type SearchData = {
  fan: FanHead; q: string; suggested: Chip[]; quests: QuestCard[];
  places: { id: string; name: string; sub: string; href: string }[]; shows: (Show & { dayLabel: string; href: string })[];
  rewards: { id: string; name: string; sub: string; img: string | null; href: string; cost: number | null }[]; count: number;
  people: { id: string; name: string; initial: string; colour: string; sub: string; href: string }[];
};

export async function loadSearch(fan: Fan, raw: string): Promise<SearchData> {
  const ev = await currentEvent();
  const q = raw.replace(/[%,()*\\"']/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
  const [{ cards }, head] = await Promise.all([questCards(fan.id, ev.id), fanHead(fan)]);
  const chip = (label: string): Chip => ({ label, href: `/search?q=${encodeURIComponent(label)}`, on: label.toLowerCase() === q.toLowerCase() });
  const top = [...cards].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 3).map((c) => c.title);
  const brands = [...new Set(cards.map((c) => c.brand).filter((b): b is string => !!b))].slice(0, 4);
  const out: SearchData = { fan: head, q, suggested: [...top, ...brands].map(chip), quests: [], places: [], shows: [], rewards: [], count: 0, people: [] };
  if (!q) return out;
  const p = `%${q}%`;
  const [qs, ps, ss, rs] = await Promise.all([
    db().from("quests").select("id").eq("event_id", ev.id).eq("status", "live").or(`title.ilike.${p},summary.ilike.${p},brand.ilike.${p}`),
    db().from("places").select("id,name,kind,brand,density").eq("event_id", ev.id).or(`name.ilike.${p},kind.ilike.${p},brand.ilike.${p}`).limit(8),
    db().from("schedule").select("*").eq("event_id", ev.id).or(`artist.ilike.${p},stage.ilike.${p},genre.ilike.${p}`).order("starts_at").limit(8),
    db().from("rewards").select("id,name,brand,kind,img,cost_points,stock,held").eq("status", "live").or(`name.ilike.${p},brand.ilike.${p},description.ilike.${p}`).limit(8),
  ]);
  const hit = new Set((qs.data ?? []).map((x) => x.id));
  out.quests = cards.filter((c) => hit.has(c.id));
  out.places = (ps.data ?? []).map((x) => ({ id: x.id, name: x.name, sub: [cap(x.kind), x.brand, DENSITY[x.density ?? ""]?.label].filter(Boolean).join(", "), href: `/map?place=${encodeURIComponent(x.id)}` }));
  out.shows = shows(ss.data ?? []).map((s) => ({ ...s, dayLabel: s.day ? dayLabel(`${s.day}T12:00:00Z`) : "", href: s.day ? `/schedule?day=${s.day}` : "/schedule" }));
  out.rewards = (rs.data ?? []).map((x) => ({
    id: x.id, name: x.name, img: x.img, cost: x.cost_points, href: `/shop/item?id=${encodeURIComponent(x.id)}`,
    sub: [cap(x.kind), x.brand, `${fmt(Math.max(0, (x.stock ?? 0) - (x.held ?? 0)))} left`].filter(Boolean).join(", "),
  }));
  // People: only fans who are friends of this fan, matched by name.
  const { data: links } = await db().from("friendships").select("fan_id,friend_id").or(`fan_id.eq.${fan.id},friend_id.eq.${fan.id}`);
  const friendIds = [...new Set((links ?? []).map((l) => (l.fan_id === fan.id ? l.friend_id : l.fan_id)))].filter((id) => id !== fan.id);
  if (friendIds.length) {
    const { data: fs } = await db().from("fans").select("id,first_name,last_name,colour,xp,city").in("id", friendIds).or(`first_name.ilike.${p},last_name.ilike.${p}`).limit(8);
    out.people = (fs ?? []).map((x) => ({
      id: x.id, name: [x.first_name, x.last_name].filter(Boolean).join(" ") || "Friend", initial: initials(x.first_name), colour: x.colour || "#4cd3ff",
      sub: ["Friend", x.city, `${fmt(x.xp ?? 0)} XP`].filter(Boolean).join(", "), href: `/friends/profile?id=${encodeURIComponent(x.id)}`,
    }));
  }
  out.count = out.quests.length + out.places.length + out.shows.length + out.rewards.length + out.people.length;
  return out;
}

export const cap = (s: string | null | undefined) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");
export const DENSITY: Record<string, { label: string; colour: string }> = {
  free: { label: "Space in the crowd", colour: "#3ddc84" }, busy: { label: "Getting busy", colour: "#ffb020" }, full: { label: "Full", colour: "#ff3b5c" },
};

export type Pin = { id: string; name: string; kind: string; img: string | null; x: number; y: number; colour: string; density: string; href: string; on: boolean; xp: number };
export type MapData = {
  fan: FanHead; event: EventHead; kinds: Chip[]; pins: Pin[]; list: Pin[];
  selected: (Pin & { brand: string | null; steps: { id: string; title: string; quest: string; xp: number; href: string; state: string }[] }) | null;
};

export async function loadMap(fan: Fan, f: { place?: string; kind?: string }): Promise<MapData> {
  const ev = await currentEvent();
  const [{ data: places }, { cards, steps }, head, progress, { data: pickups }] = await Promise.all([
    db().from("places").select("*").eq("event_id", ev.id).order("name"),
    questCards(fan.id, ev.id), fanHead(fan), getProgress(fan.id),
    db().from("rewards").select("pickup_place_id,stock,held").eq("status", "live").not("pickup_place_id", "is", null),
  ]);
  const all: Place[] = places ?? [];
  // Prizes mode: places where a prize with stock left is picked up.
  const prizePlaces = new Set((pickups ?? []).filter((r) => (r.stock ?? 0) - (r.held ?? 0) > 0).map((r) => r.pickup_place_id));
  const inMode = (p: Place) => !f.kind || (f.kind === "prizes" ? prizePlaces.has(p.id) : p.kind === f.kind);
  const kindList = [...new Set(all.map((p) => p.kind))].sort();
  const kq = f.kind ? `&kind=${encodeURIComponent(f.kind)}` : "";
  const toPin = (p: Place): Pin => ({
    id: p.id, name: p.name, kind: p.kind, img: p.img, x: Number(p.map_x ?? -1), y: Number(p.map_y ?? -1), density: p.density ?? "free",
    colour: (DENSITY[p.density ?? "free"] ?? DENSITY.free).colour, href: `/map?place=${encodeURIComponent(p.id)}${kq}`, on: p.id === f.place,
    xp: steps.filter((s) => s.place_id === p.id).reduce((n, s) => n + s.xp, 0),
  });
  const list = all.filter((p) => inMode(p) || p.id === f.place).map(toPin);
  const sel = all.find((p) => p.id === f.place);
  return {
    fan: head, event: eventHead(ev),
    kinds: [{ label: "All", href: "/map", on: !f.kind }, ...(all.some((p) => prizePlaces.has(p.id)) ? [{ label: "Prizes", href: "/map?kind=prizes", on: f.kind === "prizes" }] : []), ...kindList.map((k) => ({ label: cap(k), href: `/map?kind=${encodeURIComponent(k)}`, on: f.kind === k }))],
    pins: list.filter((p) => p.x >= 0 && p.y >= 0), list,
    selected: sel ? {
      ...toPin(sel), brand: sel.brand,
      steps: steps.filter((s) => s.place_id === sel.id).map((s) => {
        const c = cards.find((x) => x.id === s.quest_id);
        const st = progress.steps[s.id];
        return { id: s.id, title: s.title, quest: c?.title ?? "", xp: s.xp, href: st === "passed" && c ? c.href : stepHref(s), state: st === "passed" ? "Done" : st === "review" ? "Waiting for review" : "" };
      }),
    } : null,
  };
}

export type EventData = {
  fan: FanHead; event: EventHead & { description: string; dates: string; kind: string | null; organizer: string | null };
  counts: { quests: number; places: number; fans: number; prizes: number }; featured: QuestCard | null; quests: QuestCard[]; live: Live | null; now: Show[]; next: Show[];
};

export async function loadEvent(fan: Fan): Promise<EventData> {
  const ev = await currentEvent();
  const [{ cards, steps }, head, places, rewards, sched] = await Promise.all([
    questCards(fan.id, ev.id), fanHead(fan),
    db().from("places").select("id", { count: "exact", head: true }).eq("event_id", ev.id),
    db().from("rewards").select("stock,held,event_id,status").eq("status", "live"),
    db().from("schedule").select("*").eq("event_id", ev.id).order("starts_at"),
  ]);
  const ids = cards.length ? cards.map((c) => c.id) : ["-"];
  const { data: played } = await db().from("completions").select("fan_id").in("quest_id", ids).limit(5000);
  const prizes = ((rewards.data ?? []) as Pick<Reward, "stock" | "held" | "event_id">[]).filter((r) => !r.event_id || r.event_id === ev.id).reduce((n, r) => n + Math.max(0, (r.stock ?? 0) - (r.held ?? 0)), 0);
  const all = shows(sched.data ?? []);
  const featured = cards.find((c) => c.featured && !c.complete) ?? cards.find((c) => c.featured) ?? null;
  return {
    fan: head,
    event: { ...eventHead(ev), description: ev.description ?? "", kind: ev.kind, organizer: ev.organizer, dates: [dateLabel(ev.starts_at), dateLabel(ev.ends_at)].filter(Boolean).join(" to ") },
    counts: { quests: cards.length, places: places.count ?? 0, fans: new Set((played ?? []).map((c) => c.fan_id)).size, prizes },
    featured, quests: cards.filter((c) => c.id !== featured?.id).slice(0, 6), live: await liveMoment(ev.id, cards, steps),
    now: all.filter((s) => s.status === "now"), next: all.filter((s) => s.status === "next"),
  };
}

/** Ids of the schedule items this fan saved (fans.settings.saved_sets). */
export function savedSetIds(fan: Fan): string[] {
  const st = (fan as { settings?: unknown }).settings;
  const v = st && typeof st === "object" && !Array.isArray(st) ? (st as Record<string, unknown>).saved_sets : null;
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
}

export type ScheduleData = { fan: FanHead; event: EventHead; days: Chip[]; stages: Chip[]; rows: Show[]; groups: { stage: string; rows: Show[] }[]; dayLabel: string };

export async function loadSchedule(fan: Fan, f: { day?: string; stage?: string }): Promise<ScheduleData> {
  const ev = await currentEvent();
  const [{ data }, head] = await Promise.all([db().from("schedule").select("*").eq("event_id", ev.id).order("starts_at"), fanHead(fan)]);
  const savedSets = new Set(savedSetIds(fan));
  const all = shows(data ?? []).map((s) => ({ ...s, saved: savedSets.has(s.id) }));
  const dayKeys = [...new Set(all.map((s) => s.day).filter(Boolean))].sort();
  const t = today();
  const day = f.day && dayKeys.includes(f.day) ? f.day : dayKeys.includes(t) ? t : (all.find((s) => s.status === "now" || s.status === "next")?.day ?? dayKeys[0] ?? "");
  const ofDay = all.filter((s) => s.day === day);
  const stageNames = [...new Set(ofDay.map((s) => s.stage).filter(Boolean))].sort();
  const stage = f.stage && stageNames.includes(f.stage) ? f.stage : "";
  const rows = ofDay.filter((s) => !stage || s.stage === stage);
  return {
    fan: head, event: eventHead(ev),
    days: dayKeys.map((d) => ({ label: dayLabel(`${d}T12:00:00Z`), href: `/schedule?day=${d}`, on: d === day })),
    stages: [{ label: "All stages", href: `/schedule?day=${day}`, on: !stage }, ...stageNames.map((s) => ({ label: s, href: `/schedule?day=${day}&stage=${encodeURIComponent(s)}`, on: s === stage }))],
    rows, groups: [...new Set(rows.map((r) => r.stage))].sort().map((s) => ({ stage: s || "Stage", rows: rows.filter((r) => r.stage === s) })),
    dayLabel: day ? dayLabel(`${day}T12:00:00Z`) : "",
  };
}

export type InboxItem = { id: number; kind: string; title: string; body: string; ago: string; unread: boolean; href: string };
export type InboxData = { fan: FanHead; fresh: InboxItem[]; earlier: InboxItem[] };

export async function loadInbox(fan: Fan): Promise<InboxData> {
  const [rows, reads, head] = await Promise.all([
    db().from("inbox").select("*").or(`fan_id.eq.${fan.id},fan_id.is.null`).order("created_at", { ascending: false }).limit(60),
    db().from("inbox_reads").select("inbox_id").eq("fan_id", fan.id),
    fanHead(fan),
  ]);
  const read = new Set((reads.data ?? []).map((r) => r.inbox_id));
  const items = (rows.data ?? []).map((r): InboxItem => ({ id: r.id, kind: r.kind ?? "", title: r.title, body: r.body ?? "", ago: ago(r.created_at), unread: !read.has(r.id), href: `/inbox/open?id=${r.id}` }));
  return { fan: head, fresh: items.filter((i) => i.unread), earlier: items.filter((i) => !i.unread) };
}
