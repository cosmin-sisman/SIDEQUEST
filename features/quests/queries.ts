import "server-only";
import { notFound, redirect } from "next/navigation";
import { db } from "@/lib/supabase/admin";
import { currentEvent } from "@/lib/session";
import { getProgress, periodFor, proofUrl, today } from "@/lib/engine";
import { questHref, stepHref } from "@/lib/routes";
import { levelFor } from "@/lib/levels";
import { obj, type Fan, type Quest } from "@/lib/types";

const TZ = "Europe/Bucharest";

export const PROOF_LABEL: Record<string, string> = {
  qr_scan: "QR scan", hidden_code: "Hidden code", gps_geofence: "Be at the place", nfc_tap: "NFC tap", crew_scan: "Crew scan",
  ticket_scan: "Ticket scan", photo_ai: "Photo check", video_ai: "Video check", ugc_post: "Public post", audio_match: "Audio match",
  timed_quiz: "Timed quiz", photo_clue: "Photo clue", live_moment: "Live moment", limited_drop: "Limited drop", adaptive_ai: "Your pick",
  meet_someone: "Meet someone", friend_challenge: "Friend challenge", listening: "Listening", movement: "Movement",
  partner_payment: "Partner purchase", team: "Team", streak: "Streak",
};

export const FORM_LABEL: Record<string, string> = { daily: "Daily", weekly: "Weekly", chain: "Chain", collection: "Collection", season: "Season", team: "Team" };
export const FORM_COLOUR: Record<string, string> = { daily: "#d4ff3a", weekly: "#4cd3ff", chain: "#8c6bff", collection: "#ffc83a", season: "#ff5b3a", team: "#ff5b3a" };

const clock = (iso: string) => new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit" }).format(new Date(iso));

/** Milliseconds until midnight in Bucharest (daily quests reset then). */
function msToMidnight(): number {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(new Date());
  const n = (t: string) => Number(p.find((x) => x.type === t)?.value ?? 0) % 24;
  return 86400000 - (n("hour") * 3600 + n("minute") * 60 + n("second")) * 1000;
}

/** Days left in the ISO week (Monday to Sunday) in Bucharest, today included. */
function daysLeftInWeek(): number {
  const [y, m, d] = today().split("-").map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay() || 7;
  return 8 - dow;
}

function untilLabel(iso: string | null): string | null {
  if (!iso) return null;
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 0) return "Ended";
  const days = Math.floor(ms / 86400000);
  if (days >= 1) return `${days} day${days === 1 ? "" : "s"} left`;
  const h = Math.floor(ms / 3600000);
  return h >= 1 ? `${h} h left` : `${Math.max(1, Math.floor(ms / 60000))} min left`;
}

export type StepView = {
  id: string; quest_id: string; idx: number; title: string; summary: string | null; proof_type: string; proofLabel: string;
  xp: number; img: string | null; href: string; place: string | null; at: string | null; photo: string | null;
  state: "passed" | "review" | "next" | "open" | "locked";
};

export type RewardView = {
  id: string; name: string; description: string | null; img: string | null; brand: string | null;
  left: number; total: number; pickup: string | null; fallback: number;
} | null;

export type FanBits = { first_name: string; last_name: string; colour: string; points: number; streak: number; xp: number; season_xp: number };
const fanBits = (f: Fan): FanBits => ({
  first_name: f.first_name ?? "", last_name: f.last_name ?? "", colour: f.colour ?? "#d4ff3a", points: f.points, streak: f.streak, xp: f.xp, season_xp: f.season_xp,
});

async function rewardView(rewardId: string | null): Promise<RewardView> {
  if (!rewardId) return null;
  const { data: r } = await db().from("rewards").select("*").eq("id", rewardId).maybeSingle();
  if (!r) return null;
  const pickup = r.pickup_place_id ? (await db().from("places").select("name").eq("id", r.pickup_place_id).maybeSingle()).data?.name ?? null : null;
  return {
    id: r.id, name: r.name, description: r.description, img: r.img, brand: r.brand,
    left: Math.max(0, (r.stock ?? 0) - (r.held ?? 0)), total: r.stock_total ?? r.stock ?? 0, pickup, fallback: r.fallback_points ?? 0,
  };
}

async function buildView(fan: Fan, quest: Quest) {
  const period = periodFor(quest.form);
  const [progress, stepsR, qcR, compsR, reward] = await Promise.all([
    getProgress(fan.id),
    db().from("quest_steps").select("id, quest_id, idx, title, summary, proof_type, place_id, xp, img").eq("quest_id", quest.id).order("idx"),
    db().from("quest_completions").select("*").eq("fan_id", fan.id).eq("quest_id", quest.id).eq("period", period).maybeSingle(),
    db().from("completions").select("step_id, status, created_at, proof").eq("fan_id", fan.id).eq("quest_id", quest.id).eq("period", period).in("status", ["passed", "review"]),
    rewardView(quest.reward_id),
  ]);
  const rows = stepsR.data ?? [];
  const placeIds = [...new Set(rows.map((s) => s.place_id).filter((x): x is string => !!x))];
  const { data: places } = placeIds.length ? await db().from("places").select("id, name, kind").in("id", placeIds) : { data: [] as { id: string; name: string; kind: string }[] };
  const placeName = new Map((places ?? []).map((p) => [p.id, p.name]));
  const at = new Map((compsR.data ?? []).map((c) => [c.step_id, c.created_at]));

  const done = !!qcR.data || !!progress.quests[quest.id];
  let chainOpen = true;
  let nextTaken = false;
  const steps: StepView[] = rows.map((s) => {
    const p = progress.steps[s.id];
    let state: StepView["state"];
    if (p === "passed") state = "passed";
    else if (p === "review") state = "review";
    else if (quest.form === "chain" && !chainOpen) state = "locked";
    else if (!nextTaken && !done) { state = "next"; nextTaken = true; }
    else state = "open";
    if (quest.form === "chain" && p !== "passed") chainOpen = false;
    const when = at.get(s.id);
    return {
      id: s.id, quest_id: s.quest_id, idx: s.idx, title: s.title, summary: s.summary, proof_type: s.proof_type,
      proofLabel: PROOF_LABEL[s.proof_type] ?? "Proof", xp: s.xp, img: s.img, href: stepHref(s),
      place: s.place_id ? placeName.get(s.place_id) ?? null : null, at: when ? clock(when) : null, state, photo: null,
    };
  });
  if (quest.form === "collection") {
    // The fan's own proof photo for the steps they passed with a photo.
    const paths = new Map((compsR.data ?? []).filter((c) => c.status === "passed").map((c) => [c.step_id, obj(c.proof).path as unknown]));
    await Promise.all(steps.map(async (s) => {
      const path = paths.get(s.id);
      if (s.state === "passed" && typeof path === "string" && !/\.(mp4|mov|webm)$/i.test(path)) s.photo = (await proofUrl(path)) ?? null;
    }));
  }
  const need = Math.max(1, Number(obj(quest.requires).steps ?? steps.length ?? 1));
  const passed = steps.filter((s) => s.state === "passed").length;
  const next = steps.find((s) => s.state === "next") ?? null;
  const waiting = steps.some((s) => s.state === "review");
  const ticketId = qcR.data?.ticket_id ?? null;

  let timeLabel: string | null;
  if (quest.form === "daily") {
    const ms = msToMidnight();
    timeLabel = `Resets in ${Math.floor(ms / 3600000)} h ${Math.floor((ms % 3600000) / 60000)} min`;
  } else if (quest.form === "weekly") {
    const d = daysLeftInWeek();
    timeLabel = `${d} day${d === 1 ? "" : "s"} left this week`;
  } else timeLabel = untilLabel(quest.ends_at);

  const cta = done
    ? { href: ticketId ? `/rewards/ticket?id=${ticketId}` : "/rewards", label: ticketId ? "See your prize" : "See your rewards" }
    : next
      ? { href: next.href, label: steps.length > 1 ? `Go to step ${steps.indexOf(next) + 1}` : `Start: ${next.proofLabel}` }
      : waiting
        ? { href: "/inbox", label: "Proof in review" }
        : { href: "/quests", label: "Back to quests" };

  const data = obj(quest.data);
  const tiers = (Array.isArray(data.tiers) && quest.form === "collection" ? (data.tiers as any[]) : [])
    .filter((t) => t && typeof t === "object" && Number.isFinite(Number(t.at)))
    .map((t) => ({
      at: Number(t.at), name: String(t.name ?? `${t.at} collected`),
      reward: String(t.reward ?? [t.xp ? `+${t.xp} XP` : "", t.points ? `${t.points} points` : ""].filter(Boolean).join(" and ")),
      reached: passed >= Number(t.at), toGo: Math.max(0, Number(t.at) - passed),
    }));
  const notes = [data.note, data.alt, data.prize_note].filter((x): x is string => typeof x === "string" && !!x);

  // Friends of this fan who have passed steps of this quest in the current period (weekly screen).
  type FriendRow = { id: string; name: string; initial: string; colour: string; passed: number; done: boolean; me: boolean };
  let friendsOn: FriendRow[] = [];
  if (quest.form === "weekly") {
    const { data: links } = await db().from("friendships").select("friend_id").eq("fan_id", fan.id);
    const fids = (links ?? []).map((l) => l.friend_id);
    if (fids.length) {
      const [{ data: fcomps }, { data: fpeople }, { data: fdone }] = await Promise.all([
        db().from("completions").select("fan_id, step_id").eq("quest_id", quest.id).eq("period", period).eq("status", "passed").in("fan_id", fids),
        db().from("fans").select("id, first_name, colour").in("id", fids),
        db().from("quest_completions").select("fan_id").eq("quest_id", quest.id).eq("period", period).in("fan_id", fids),
      ]);
      const per = new Map<string, Set<string>>();
      for (const c of fcomps ?? []) {
        if (!per.has(c.fan_id)) per.set(c.fan_id, new Set());
        per.get(c.fan_id)!.add(c.step_id);
      }
      const doneSet = new Set((fdone ?? []).map((r) => r.fan_id));
      friendsOn = (fpeople ?? []).filter((f) => per.has(f.id) || doneSet.has(f.id)).map((f) => {
        const n = doneSet.has(f.id) ? need : Math.min(need, per.get(f.id)?.size ?? 0);
        return { id: f.id, name: f.first_name ?? "Friend", initial: (f.first_name?.[0] ?? "?").toUpperCase(), colour: f.colour ?? "#8c6bff", passed: n, done: n >= need, me: false };
      });
    }
    const mine = done ? need : Math.min(passed, need);
    friendsOn.push({ id: fan.id, name: "You", initial: (fan.first_name?.[0] ?? "?").toUpperCase(), colour: fan.colour ?? "#d4ff3a", passed: mine, done, me: true });
    friendsOn.sort((a, b) => b.passed - a.passed);
  }
  const savedList: unknown[] = Array.isArray(obj(fan.settings).saved_quests) ? obj(fan.settings).saved_quests : [];
  const saved = savedList.map(String).includes(quest.id);

  return {
    tiers, notes, friendsOn, saved,
    quest: {
      id: quest.id, title: quest.title, summary: quest.summary, story: quest.story, form: quest.form, brand: quest.brand, img: quest.img,
      xp: quest.xp, points: quest.points, status: quest.status,
    },
    formLabel: FORM_LABEL[quest.form] ?? quest.form,
    formColour: FORM_COLOUR[quest.form] ?? "#d4ff3a",
    steps, need, passed: Math.min(passed, Math.max(need, passed)), done, waiting, ticketId, next, cta, reward, timeLabel,
    place: next?.place ?? steps.find((s) => s.place)?.place ?? reward?.pickup ?? null,
    fan: fanBits(fan),
  };
}
export type QuestView = Awaited<ReturnType<typeof buildView>>;

async function pickQuest(fan: Fan, form: string, id?: string): Promise<Quest> {
  if (id) {
    const { data } = await db().from("quests").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    if (data.form !== form) redirect(questHref(data));
    return data;
  }
  const event = await currentEvent();
  const [{ data: live }, progress] = await Promise.all([
    db().from("quests").select("*").eq("form", form).eq("status", "live").eq("event_id", event.id).order("sort"),
    getProgress(fan.id),
  ]);
  let list = live ?? [];
  if (!list.length) list = (await db().from("quests").select("*").eq("form", form).eq("status", "live").order("sort")).data ?? [];
  const quest = list.find((q) => !progress.quests[q.id]) ?? list[0];
  if (!quest) notFound();
  return quest;
}

/** /quests/<form>?id= : the quest with its steps, the fan's progress, the reward and the next action. */
export async function loadQuest(fan: Fan, form: string, id?: string): Promise<QuestView> {
  return buildView(fan, await pickQuest(fan, form, id));
}

export type Person = { id: string; first_name: string; last_name: string; colour: string };

/** /quests/team : the quest, the team step, the fan's friends and who is already in. */
export async function loadTeam(fan: Fan, id?: string) {
  const quest = await pickQuest(fan, "team", id);
  const view = await buildView(fan, quest);
  const { data: raw } = await db().from("quest_steps").select("id, config, proof_type").eq("quest_id", quest.id).order("idx");
  const teamRaw = (raw ?? []).find((s) => s.proof_type === "team") ?? null;
  const teamStep = teamRaw ? view.steps.find((s) => s.id === teamRaw.id) ?? null : null;
  const size = Math.max(2, Number(obj(teamRaw?.config).size ?? 2));
  const { data: links } = await db().from("friendships").select("friend_id").eq("fan_id", fan.id);
  const ids = (links ?? []).map((l) => l.friend_id);
  const { data: people } = ids.length ? await db().from("fans").select("id, first_name, last_name, colour").in("id", ids).order("first_name") : { data: [] };
  const friends: Person[] = (people ?? []).map((p) => ({ id: p.id, first_name: p.first_name ?? "", last_name: p.last_name ?? "", colour: p.colour ?? "#8c6bff" }));

  let members: Person[] = [];
  if (teamStep && (teamStep.state === "passed" || teamStep.state === "review")) {
    const { data: c } = await db().from("completions").select("proof").eq("fan_id", fan.id).eq("step_id", teamStep.id).eq("period", periodFor(quest.form))
      .in("status", ["passed", "review"]).order("created_at", { ascending: false }).limit(1).maybeSingle();
    const picked: unknown[] = Array.isArray(obj(c?.proof).members) ? obj(c?.proof).members : [];
    const set = new Set(picked.map(String));
    members = friends.filter((f) => set.has(f.id));
    const missing = [...set].filter((x) => !members.some((m) => m.id === x));
    if (missing.length) {
      const { data: more } = await db().from("fans").select("id, first_name, last_name, colour").in("id", missing);
      members = members.concat((more ?? []).map((p) => ({ id: p.id, first_name: p.first_name ?? "", last_name: p.last_name ?? "", colour: p.colour ?? "#8c6bff" })));
    }
  }
  return { ...view, teamStep, size, friends, members, formed: !!teamStep && teamStep.state === "passed" };
}
export type TeamView = Awaited<ReturnType<typeof loadTeam>>;

/** /season : season XP, tiers from quest.data.tiers, leaderboard, time left. */
export async function loadSeason(fan: Fan) {
  const event = await currentEvent();
  let { data: quest } = await db().from("quests").select("*").eq("form", "season").eq("event_id", event.id).order("sort").limit(1).maybeSingle();
  if (!quest) quest = (await db().from("quests").select("*").eq("form", "season").order("sort").limit(1).maybeSingle()).data;
  const data = obj(quest?.data);
  const rawTiers: any[] = Array.isArray(data.tiers) ? data.tiers : [];
  const tiers = rawTiers
    .map((t) => {
      const o = t && typeof t === "object" ? t : { xp: Number(t) };
      return {
        at: Number(o.xp ?? o.at ?? o.min ?? o.season_xp ?? o.threshold ?? 0),
        label: String(o.reward ?? o.name ?? o.title ?? o.label ?? o.prize ?? ""),
        note: o.description ?? o.note ?? null as string | null,
      };
    })
    .sort((a, b) => a.at - b.at)
    .map((t, i) => ({ ...t, n: i + 1, label: t.label || `Tier ${i + 1}`, reached: fan.season_xp >= t.at }));
  const reachedCount = tiers.filter((t) => t.reached).length;
  const nextTier = tiers.find((t) => !t.reached) ?? null;
  const prevAt = reachedCount ? tiers[reachedCount - 1].at : 0;
  const progress = nextTier ? Math.max(0, Math.min(1, (fan.season_xp - prevAt) / Math.max(1, nextTier.at - prevAt))) : 1;

  const [{ data: top }, { count }, { data: others }] = await Promise.all([
    db().from("fans").select("id, first_name, last_name, colour, season_xp").order("season_xp", { ascending: false }).order("id").limit(10),
    db().from("fans").select("id", { count: "exact", head: true }).gt("season_xp", fan.season_xp),
    db().from("quests").select("id, title, summary, form, img, brand").eq("event_id", event.id).eq("status", "live").in("form", ["team", "chain", "collection"]).order("sort").limit(3),
  ]);
  const rank = (count ?? 0) + 1;
  const rawChapters: any[] = Array.isArray(obj(event.data).chapters) ? obj(event.data).chapters : [];
  const chapters = rawChapters.filter((c) => c && typeof c === "object" && c.name).map((c) => {
    const raw = String(c.status ?? "").toLowerCase();
    const status = raw === "now" ? "now" : raw === "done" || raw.startsWith("recap") ? "done" : "next";
    return { name: String(c.name), month: String(c.month ?? ""), status: status as "now" | "done" | "next", img: (typeof c.img === "string" && c.img ? c.img : status === "now" ? event.img : quest?.img ?? event.img) as string | null };
  });
  const board = (top ?? []).map((f, i) => ({
    rank: i + 1, id: f.id, name: [f.first_name, f.last_name?.[0] ? `${f.last_name[0]}.` : ""].filter(Boolean).join(" ") || "Fan",
    initial: (f.first_name?.[0] ?? "?").toUpperCase(), colour: f.colour ?? "#8c6bff", xp: f.season_xp, me: f.id === fan.id,
  }));
  return {
    fan: fanBits(fan),
    eventName: event.name,
    quest: quest ? { id: quest.id, title: quest.title, summary: quest.summary, story: quest.story, img: quest.img, brand: quest.brand } : null,
    tiers, reachedCount, nextTier, progress, chapters,
    timeLeft: untilLabel(quest?.ends_at ?? event.ends_at),
    board, rank, meOnBoard: board.some((b) => b.me),
    others: (others ?? []).map((q) => ({ id: q.id, title: q.title, summary: q.summary, img: q.img, href: questHref(q), form: FORM_LABEL[q.form] ?? q.form })),
  };
}
export type SeasonView = Awaited<ReturnType<typeof loadSeason>>;

/** The last 7 days in Bucharest, with the days on which the fan finished a quest. */
export async function weekOf(fanId: string) {
  const since = new Date(Date.now() - 8 * 86400000).toISOString();
  const { data } = await db().from("quest_completions").select("completed_at").eq("fan_id", fanId).gte("completed_at", since);
  const days = new Set((data ?? []).map((r) => today(new Date(r.completed_at))));
  return Array.from({ length: 7 }, (_, k) => {
    const d = new Date(Date.now() - (6 - k) * 86400000);
    const key = today(d);
    return {
      key, done: days.has(key), isToday: k === 6, num: Number(key.slice(8)),
      letter: new Intl.DateTimeFormat("en-GB", { timeZone: TZ, weekday: "short" }).format(d).slice(0, 1),
      name: new Intl.DateTimeFormat("en-GB", { timeZone: TZ, weekday: "short" }).format(d),
    };
  });
}
export type WeekDay = Awaited<ReturnType<typeof weekOf>>[number];

/** /streak : streak, freezes, the last 7 days, streak milestones (steps with proof_type streak) and a quest for today. */
export async function loadStreak(fan: Fan) {
  const event = await currentEvent();
  const [week, progress, { data: live }] = await Promise.all([
    weekOf(fan.id),
    getProgress(fan.id),
    db().from("quests").select("id, title, summary, form, img, xp, points, brand, sort").eq("status", "live").eq("event_id", event.id).order("sort"),
  ]);
  const quests = live ?? [];
  const { data: raw } = quests.length
    ? await db().from("quest_steps").select("id, quest_id, title, summary, xp, config, idx").eq("proof_type", "streak").in("quest_id", quests.map((q) => q.id)).order("idx")
    : { data: [] };
  const byId = new Map(quests.map((q) => [q.id, q]));
  const milestones = (raw ?? [])
    .map((s) => {
      const days = Math.max(1, Number(obj(s.config).days ?? 3));
      const q = byId.get(s.quest_id);
      const p = progress.steps[s.id];
      return {
        id: s.id, title: s.title, summary: s.summary, days, xp: s.xp, questTitle: q?.title ?? "", questXp: q?.xp ?? 0, questPoints: q?.points ?? 0,
        state: (p === "passed" ? "claimed" : fan.streak >= days ? "ready" : "locked") as "claimed" | "ready" | "locked",
        toGo: Math.max(0, days - fan.streak),
      };
    })
    .sort((a, b) => a.days - b.days);
  const [cy, cm, cd] = today().split("-").map(Number);
  const pad = (n: number) => String(n).padStart(2, "0");
  const { data: mrows } = await db().from("quest_completions").select("completed_at").eq("fan_id", fan.id).gte("completed_at", new Date(Date.UTC(cy, cm - 1, 1) - 86400000).toISOString());
  const mdays = new Set((mrows ?? []).map((r) => today(new Date(r.completed_at))));
  const month = Array.from({ length: new Date(Date.UTC(cy, cm, 0)).getUTCDate() }, (_, i) => {
    const key = `${cy}-${pad(cm)}-${pad(i + 1)}`;
    return { key, num: i + 1, done: mdays.has(key), isToday: i + 1 === cd, future: i + 1 > cd };
  });
  const monthName = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, month: "long" }).format(new Date());
  const pool = quests.filter((q) => q.form !== "season" && !progress.quests[q.id]);
  const pick = pool.find((q) => q.form === "daily") ?? pool[0] ?? null;
  const doneToday = week[6]?.done ?? false;
  return {
    fan: fanBits(fan),
    streak: fan.streak, freezes: fan.streak_freezes, lastDay: fan.last_quest_day, doneToday, week, month, monthName, milestones,
    eventName: event.name,
    pick: pick ? { id: pick.id, title: pick.title, summary: pick.summary, img: pick.img, xp: pick.xp, brand: pick.brand, form: FORM_LABEL[pick.form] ?? pick.form, href: questHref(pick) } : null,
  };
}
export type StreakView = Awaited<ReturnType<typeof loadStreak>>;

/** /outcome/success?c= : what the fan just earned and where to go next. */
export async function loadSuccess(fan: Fan, completionId?: string) {
  if (!completionId) notFound();
  const { data: c } = await db().from("completions").select("*").eq("id", completionId).eq("fan_id", fan.id).maybeSingle();
  if (!c) notFound();
  if (c.status === "review") redirect(`/outcome/review?c=${c.id}`);
  if (c.status === "rejected") redirect(`/outcome/failed?step=${encodeURIComponent(c.step_id)}&reason=${encodeURIComponent(c.reason ?? "not_verified")}`);
  const [{ data: step }, { data: quest }, { data: qc }, { data: steps }, progress, week] = await Promise.all([
    db().from("quest_steps").select("id, quest_id, idx, title, summary, proof_type, xp, img").eq("id", c.step_id).maybeSingle(),
    db().from("quests").select("*").eq("id", c.quest_id).maybeSingle(),
    db().from("quest_completions").select("*").eq("fan_id", fan.id).eq("quest_id", c.quest_id).eq("period", c.period).maybeSingle(),
    db().from("quest_steps").select("id, quest_id, idx, title, proof_type").eq("quest_id", c.quest_id).order("idx"),
    getProgress(fan.id),
    weekOf(fan.id),
  ]);
  if (!step || !quest) notFound();
  const reward = await rewardView(quest.reward_id);
  const ticket = qc?.ticket_id ? (await db().from("tickets").select("id, code, status, expires_at").eq("id", qc.ticket_id).eq("fan_id", fan.id).maybeSingle()).data : null;
  const questDone = !!qc;
  const fallbackPoints = questDone && quest.reward_id && !ticket ? reward?.fallback ?? 0 : 0;
  const list = steps ?? [];
  const nextStep = questDone ? null : list.find((s) => !progress.steps[s.id]) ?? null;
  const next = ticket
    ? { href: `/rewards/ticket?id=${ticket.id}`, label: "See your prize" }
    : nextStep
      ? { href: stepHref(nextStep), label: `Next: ${nextStep.title}` }
      : { href: "/quests", label: "Back to quests" };
  const level = levelFor(fan.xp);
  return {
    fan: fanBits(fan),
    step: { id: step.id, title: step.title, xp: step.xp, number: list.findIndex((s) => s.id === step.id) + 1, of: list.length },
    quest: { id: quest.id, title: quest.title, form: quest.form, img: quest.img, brand: quest.brand, href: questHref(quest) },
    questDone,
    xp: step.xp + (questDone ? qc!.xp : 0),
    stepXp: step.xp, questXp: questDone ? qc!.xp : 0, questPoints: questDone ? qc!.points : 0,
    fallbackPoints,
    ticket: ticket ? { id: ticket.id, code: ticket.code } : null,
    reward,
    totals: { xp: fan.xp, points: fan.points, streak: fan.streak },
    level: { name: level.name, colour: level.colour, next: level.next, toNext: level.toNext, progress: level.progress },
    week, next,
  };
}
export type SuccessView = Awaited<ReturnType<typeof loadSuccess>>;

/** /outcome/review?c= : the proof is waiting for a moderator. */
export async function loadReview(fan: Fan, completionId?: string) {
  if (!completionId) notFound();
  const { data: c } = await db().from("completions").select("*").eq("id", completionId).eq("fan_id", fan.id).maybeSingle();
  if (!c) notFound();
  if (c.status === "passed") redirect(`/outcome/success?c=${c.id}`);
  if (c.status === "rejected") redirect(`/outcome/failed?step=${encodeURIComponent(c.step_id)}&reason=${encodeURIComponent(c.reason ?? "not_verified")}`);
  const [{ data: step }, { data: quest }, { data: steps }] = await Promise.all([
    db().from("quest_steps").select("id, quest_id, idx, title, summary, proof_type, xp, img").eq("id", c.step_id).maybeSingle(),
    db().from("quests").select("*").eq("id", c.quest_id).maybeSingle(),
    db().from("quest_steps").select("id").eq("quest_id", c.quest_id).order("idx"),
  ]);
  if (!step || !quest) notFound();
  const proof = obj(c.proof);
  const photo = typeof proof.path === "string" && !/\.(mp4|mov|webm)$/i.test(proof.path) ? await proofUrl(proof.path) : null;
  const list = steps ?? [];
  return {
    fan: fanBits(fan),
    step: { id: step.id, title: step.title, xp: step.xp, proofLabel: PROOF_LABEL[step.proof_type] ?? "Proof", href: stepHref(step), img: step.img, number: list.findIndex((s) => s.id === step.id) + 1, of: list.length },
    quest: { id: quest.id, title: quest.title, img: quest.img, xp: quest.xp, points: quest.points, href: questHref(quest) },
    score: c.score, sentAt: clock(c.created_at), photo, link: typeof proof.url === "string" ? proof.url : null,
  };
}
export type ReviewView = Awaited<ReturnType<typeof loadReview>>;

const REASONS: Record<string, { title: string; body: string }> = {
  wrong_code: { title: "That code does not match", body: "Check the characters and try again. Codes are not case sensitive." },
  too_far: { title: "You are too far from the place", body: "Walk closer until you are inside the zone, then check in again." },
  no_location: { title: "We could not read your location", body: "Allow location access for this site and try again." },
  no_photo: { title: "No photo or clip arrived", body: "Take the photo again and wait for the upload to finish." },
  not_verified: { title: "We could not verify the proof", body: "Make sure the subject is clear and well lit, then try again." },
  quiz_failed: { title: "Not enough right answers", body: "Take the quiz again. The questions stay the same." },
  too_slow: { title: "Time ran out", body: "Answer before the timer ends. You can start again." },
  not_live: { title: "The moment is not live", body: "This step only works while the live moment is running. Watch the schedule." },
  sold_out: { title: "The drop is gone", body: "All the places were taken. Other quests still have prizes." },
  locked: { title: "This step is still locked", body: "Finish the earlier steps of the chain first." },
  quest_closed: { title: "This quest is closed", body: "It is paused or has ended. Pick another quest." },
  on_hold: { title: "Your account is on hold", body: "Proofs are paused while we look at a report. Check your inbox." },
  team_incomplete: { title: "The team is not complete", body: "Pick enough friends to reach the team size." },
  no_friend: { title: "Pick a friend first", body: "Challenges need someone from your friends list." },
  too_short: { title: "Not long enough yet", body: "Keep going until the bar is full, then submit." },
  streak_short: { title: "Your streak is not long enough yet", body: "Finish a quest every day to reach this milestone." },
  bad_link: { title: "That link does not look right", body: "Paste the full public link to your post." },
  no_match: { title: "No match with the track", body: "Move closer to the stage and listen again." },
  unknown_step: { title: "We could not find that step", body: "The quest may have changed. Go back to the quest list." },
};

/** /outcome/failed?step=&reason= : why it failed and how to try again. */
export async function loadFailed(fan: Fan, stepId?: string, reason?: string) {
  const code = reason && REASONS[reason] ? reason : stepId ? "not_verified" : "unknown_step";
  const { data: step } = stepId
    ? await db().from("quest_steps").select("id, quest_id, idx, title, summary, proof_type, xp, place_id").eq("id", stepId).maybeSingle()
    : { data: null };
  const placeRow = step?.place_id ? (await db().from("places").select("name, map_x, map_y, img, radius_m").eq("id", step.place_id).maybeSingle()).data : null;
  const quest = step ? (await db().from("quests").select("*").eq("id", step.quest_id).maybeSingle()).data : null;
  let tries = 0;
  let number = 0;
  let of = 0;
  if (step && quest) {
    const [{ count }, { data: steps }] = await Promise.all([
      db().from("completions").select("id", { count: "exact", head: true }).eq("fan_id", fan.id).eq("step_id", step.id).eq("period", periodFor(quest.form)).eq("status", "rejected"),
      db().from("quest_steps").select("id").eq("quest_id", quest.id).order("idx"),
    ]);
    tries = count ?? 0;
    of = steps?.length ?? 0;
    number = (steps ?? []).findIndex((s) => s.id === step.id) + 1;
  }
  const onFail = obj(quest?.on_fail);
  const message = [onFail.message, onFail.text, onFail.note, onFail.hint, onFail.copy].find((v) => typeof v === "string" && v) as string | undefined;
  const rules = Object.entries(onFail)
    .filter(([k, v]) => !["message", "text", "note", "hint", "copy"].includes(k) && (typeof v === "string" || typeof v === "number" || typeof v === "boolean"))
    .map(([k, v]) => ({ key: k.replace(/_/g, " "), value: typeof v === "boolean" ? (v ? "yes" : "no") : String(v) }));
  const others = Object.entries(REASONS).filter(([k]) => k !== code && ["wrong_code", "too_far", "not_verified", "too_slow", "quest_closed"].includes(k)).slice(0, 3).map(([k, v]) => ({ code: k, ...v }));
  return {
    fan: fanBits(fan),
    code, ...REASONS[code],
    step: step ? { id: step.id, title: step.title, proofLabel: PROOF_LABEL[step.proof_type] ?? "Proof", href: stepHref(step), number, of } : null,
    quest: quest ? { id: quest.id, title: quest.title, href: questHref(quest) } : null,
    tries, onFail: { message: message ?? null, rules }, others,
    place: placeRow ? { name: placeRow.name, x: Math.max(12, Math.min(88, Number(placeRow.map_x ?? 50))), y: Math.max(28, Math.min(72, Number(placeRow.map_y ?? 50))), img: placeRow.img, radius: placeRow.radius_m } : null,
    canRetry: !!step && !["quest_closed", "on_hold", "sold_out", "unknown_step", "locked"].includes(code),
  };
}
export type FailedView = Awaited<ReturnType<typeof loadFailed>>;
