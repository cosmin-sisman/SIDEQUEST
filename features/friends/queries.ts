import "server-only";
import { headers } from "next/headers";
import QRCode from "qrcode";
import { db } from "@/lib/supabase/admin";
import { currentEvent } from "@/lib/session";
import { getProgress, today } from "@/lib/engine";
import { levelFor, initials } from "@/lib/levels";
import { questHref } from "@/lib/routes";
import type { Fan } from "@/lib/types";

export type Person = {
  id: string;
  name: string;
  initials: string;
  colour: string;
  level: string;
  xp: number;
  seasonXp: number;
  streak: number;
  active: boolean;
  me: boolean;
  href: string;
};
export type Top = { streak: number; points: number };
export type Board = "week" | "season" | "all";
export type Row = Person & { score: number; rank: number };
export type Activity = { id: string; name: string; initials: string; colour: string; text: string; when: string };
export type TeamQuest = { title: string; href: string; each: number; members: { name: string; done: boolean }[]; line: string } | null;

function person(f: Pick<Fan, "id" | "first_name" | "last_name" | "colour" | "xp" | "season_xp" | "streak" | "last_quest_day">, meId: string): Person {
  const me = f.id === meId;
  return {
    id: f.id,
    name: me ? "You" : f.first_name || "Fan",
    initials: initials(f.first_name, null),
    colour: f.colour || "#8c6bff",
    level: levelFor(f.xp).name,
    xp: f.xp,
    seasonXp: f.season_xp,
    streak: f.streak,
    active: f.last_quest_day === today(),
    me,
    href: me ? "/profile" : `/friends/profile?id=${f.id}`,
  };
}

export function ago(iso: string): string {
  const m = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  if (m < 60 * 24) return `${Math.round(m / 60)} h ago`;
  const d = Math.round(m / 1440);
  return d === 1 ? "yesterday" : `${d} days ago`;
}

export async function friendIds(fanId: string): Promise<string[]> {
  const { data } = await db().from("friendships").select("friend_id").eq("fan_id", fanId);
  return (data ?? []).map((r) => r.friend_id);
}

const FAN_COLS = "id, first_name, last_name, colour, xp, season_xp, streak, last_quest_day";

export async function loadFriends(fan: Fan, board: Board) {
  const ids = await friendIds(fan.id);
  const event = await currentEvent();
  const since = new Date(Date.now() - 7 * 86400000).toISOString();
  const all = [fan.id, ...ids];
  const [fr, week, acts, team] = await Promise.all([
    ids.length ? db().from("fans").select(FAN_COLS).in("id", ids) : Promise.resolve({ data: [] as Pick<Fan, "id" | "first_name" | "last_name" | "colour" | "xp" | "season_xp" | "streak" | "last_quest_day">[] }),
    board === "week" ? db().from("ledger").select("fan_id, delta, kind").in("fan_id", all).gte("created_at", since) : Promise.resolve({ data: [] as { fan_id: string; delta: number; kind: string }[] }),
    ids.length ? db().from("quest_completions").select("fan_id, quest_id, completed_at, xp").in("fan_id", ids).order("completed_at", { ascending: false }).limit(5) : Promise.resolve({ data: [] as { fan_id: string; quest_id: string; completed_at: string; xp: number }[] }),
    db().from("quests").select("id, title, form, xp, points").eq("event_id", event.id).eq("form", "team").eq("status", "live").order("sort").limit(1).maybeSingle(),
  ]);
  const friends = (fr.data ?? []).map((f) => person(f, fan.id)).sort((a, b) => b.xp - a.xp);
  const me = person(fan, fan.id);
  const weekXp = new Map<string, number>();
  for (const l of week.data ?? []) if (l.kind === "xp" && l.delta > 0) weekXp.set(l.fan_id, (weekXp.get(l.fan_id) ?? 0) + l.delta);
  const score = (p: Person) => (board === "week" ? weekXp.get(p.id) ?? 0 : board === "all" ? p.xp : p.seasonXp);
  const rows: Row[] = [me, ...friends]
    .map((p) => ({ ...p, score: score(p), rank: 0 }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .map((p, i) => ({ ...p, rank: i + 1 }));

  const qIds = [...new Set((acts.data ?? []).map((a) => a.quest_id))];
  const titles = qIds.length ? (await db().from("quests").select("id, title").in("id", qIds)).data ?? [] : [];
  const title = new Map(titles.map((q) => [q.id, q.title]));
  const byId = new Map(friends.map((f) => [f.id, f]));
  const activity: Activity[] = (acts.data ?? []).flatMap((a, i) => {
    const p = byId.get(a.fan_id);
    return p ? [{ id: `${a.fan_id}-${a.quest_id}-${i}`, name: p.name, initials: p.initials, colour: p.colour, text: ` finished ${title.get(a.quest_id) ?? "a quest"}`, when: ago(a.completed_at) }] : [];
  });

  let teamQuest: TeamQuest = null;
  if (team.data) {
    const crew = [me, ...friends.slice(0, 3)];
    const { data: done } = await db().from("completions").select("fan_id").eq("quest_id", team.data.id).eq("status", "passed").in("fan_id", crew.map((c) => c.id));
    const set = new Set((done ?? []).map((d) => d.fan_id));
    const members = crew.map((c) => ({ name: c.name, done: set.has(c.id) }));
    const n = members.filter((m) => m.done).length;
    teamQuest = {
      title: team.data.title,
      href: questHref(team.data),
      each: team.data.xp,
      members,
      line: `${n} of ${members.length} have checked in.`,
    };
  }
  const top: Top = { streak: fan.streak, points: fan.points };
  return { me, friends, rows, activity, teamQuest, board, top, eventName: event.name, activeCount: friends.filter((f) => f.active).length };
}
export type FriendsData = Awaited<ReturnType<typeof loadFriends>>;

export async function loadFriend(fan: Fan, id: string) {
  if (!id || id === fan.id) return null;
  const link = await db().from("friendships").select("friend_id").eq("fan_id", fan.id).eq("friend_id", id).maybeSingle();
  if (!link.data) return null;
  const { data: f } = await db().from("fans").select(FAN_COLS).eq("id", id).maybeSingle();
  if (!f) return null;
  const [fb, theirs, mine] = await Promise.all([
    db().from("fan_badges").select("badge_id, earned_at").eq("fan_id", id).order("earned_at", { ascending: false }),
    db().from("quest_completions").select("quest_id").eq("fan_id", id),
    db().from("quest_completions").select("quest_id").eq("fan_id", fan.id),
  ]);
  const badgeIds = (fb.data ?? []).map((b) => b.badge_id);
  const badgeRows = badgeIds.length ? (await db().from("badges").select("id, name, colour, icon").in("id", badgeIds)).data ?? [] : [];
  const theirQ = new Set((theirs.data ?? []).map((q) => q.quest_id));
  const sharedIds = [...new Set((mine.data ?? []).map((q) => q.quest_id))].filter((q) => theirQ.has(q));
  const sharedRows = sharedIds.length ? (await db().from("quests").select("id, title, form, img, brand").in("id", sharedIds).limit(4)).data ?? [] : [];
  const p = person(f, fan.id);
  return {
    friend: p,
    quests: (theirs.data ?? []).length,
    badges: badgeRows.map((b) => ({ id: b.id, name: b.name, colour: b.colour || "#8c6bff" })),
    shared: sharedRows.map((q) => ({ id: q.id, title: q.title, img: q.img, href: questHref(q), line: q.brand ? `With ${q.brand}, you both finished it` : "You both finished it" })),
    top: { streak: fan.streak, points: fan.points } as Top,
    eventName: (await currentEvent()).name,
  };
}
export type FriendData = NonNullable<Awaited<ReturnType<typeof loadFriend>>>;

export async function loadInvite(fan: Fan) {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") || host.startsWith("127.") ? "http" : "https");
  const url = `${proto}://${host}/signup?invite=${encodeURIComponent(fan.invite_code)}`;
  const qr = await QRCode.toString(url, { type: "svg", margin: 1, color: { dark: "#100c24", light: "#0000" } });
  const { data: joined } = await db().from("fans").select("id, first_name, colour, created_at").eq("invited_by", fan.id).order("created_at", { ascending: false });
  const ids = (joined ?? []).map((j) => j.id);
  const [done, paid] = await Promise.all([
    ids.length ? db().from("quest_completions").select("fan_id").in("fan_id", ids) : Promise.resolve({ data: [] as { fan_id: string }[] }),
    ids.length ? db().from("ledger").select("ref, delta, kind").eq("fan_id", fan.id).in("ref", ids) : Promise.resolve({ data: [] as { ref: string | null; delta: number; kind: string }[] }),
  ]);
  const finished = new Set((done.data ?? []).map((d) => d.fan_id));
  const bonus = new Map<string, number>();
  for (const l of paid.data ?? []) if (l.ref && l.kind !== "xp") bonus.set(l.ref, (bonus.get(l.ref) ?? 0) + l.delta);
  return {
    code: fan.invite_code,
    url,
    shown: url.replace(/^https?:\/\//, ""),
    qr,
    invites: (joined ?? []).map((j) => ({
      id: j.id,
      name: j.first_name || "Fan",
      initials: initials(j.first_name, null),
      colour: j.colour || "#8c6bff",
      line: finished.has(j.id) ? "Joined and finished a quest" : `Joined ${ago(j.created_at)}, no quest yet`,
      finished: finished.has(j.id),
      bonus: bonus.get(j.id) ?? 0,
    })),
    top: { streak: fan.streak, points: fan.points } as Top,
  };
}
export type InviteData = Awaited<ReturnType<typeof loadInvite>>;

export async function loadRecap(fan: Fan) {
  const event = await currentEvent();
  const [qc, ledger, fb, tickets, friends, ahead, total] = await Promise.all([
    db().from("quest_completions").select("quest_id, xp, points, completed_at").eq("fan_id", fan.id),
    db().from("ledger").select("delta, kind").eq("fan_id", fan.id),
    db().from("fan_badges").select("badge_id").eq("fan_id", fan.id),
    db().from("tickets").select("id, reward_id, status").eq("fan_id", fan.id),
    db().from("friendships").select("friend_id").eq("fan_id", fan.id),
    db().from("fans").select("id", { count: "exact", head: true }).gt("season_xp", fan.season_xp),
    db().from("fans").select("id", { count: "exact", head: true }),
  ]);
  const qIds = [...new Set((qc.data ?? []).map((q) => q.quest_id))];
  const [quests, eventQuests, badges, friendRows, rewards] = await Promise.all([
    qIds.length ? db().from("quests").select("id, title, brand, img").in("id", qIds) : Promise.resolve({ data: [] as { id: string; title: string; brand: string | null; img: string | null }[] }),
    db().from("quests").select("img").eq("event_id", event.id).not("img", "is", null).order("sort").limit(4),
    (fb.data ?? []).length ? db().from("badges").select("id, name").in("id", (fb.data ?? []).map((b) => b.badge_id)) : Promise.resolve({ data: [] as { id: string; name: string }[] }),
    (friends.data ?? []).length ? db().from("fans").select("id, first_name").in("id", (friends.data ?? []).map((f) => f.friend_id)) : Promise.resolve({ data: [] as { id: string; first_name: string }[] }),
    (tickets.data ?? []).length ? db().from("rewards").select("id, name").in("id", [...new Set((tickets.data ?? []).map((t) => t.reward_id))]) : Promise.resolve({ data: [] as { id: string; name: string }[] }),
  ]);
  let xp = 0;
  let points = 0;
  for (const l of ledger.data ?? []) {
    if (l.delta <= 0) continue;
    if (l.kind === "xp") xp += l.delta;
    else points += l.delta;
  }
  if (!(ledger.data ?? []).length) {
    xp = (qc.data ?? []).reduce((s, q) => s + q.xp, 0);
    points = (qc.data ?? []).reduce((s, q) => s + q.points, 0);
  }
  const brands = new Map<string, number>();
  for (const q of qc.data ?? []) {
    const b = (quests.data ?? []).find((x) => x.id === q.quest_id)?.brand;
    if (b) brands.set(b, (brands.get(b) ?? 0) + 1);
  }
  const topBrand = [...brands.entries()].sort((a, b) => b[1] - a[1])[0] ?? null;
  const redeemed = (tickets.data ?? []).filter((t) => t.status === "redeemed");
  const rewardName = new Map((rewards.data ?? []).map((r) => [r.id, r.name]));
  const days = Math.max(1, Math.round((new Date(event.ends_at ?? Date.now()).getTime() - new Date(event.starts_at ?? Date.now()).getTime()) / 86400000));
  const imgs = [...(quests.data ?? []).map((q) => q.img), ...(eventQuests.data ?? []).map((q) => q.img), event.img].filter((x): x is string => !!x);
  const pics = [...new Set(imgs)].slice(0, 4);
  const names = (list: string[]) => (list.length ? list.slice(0, 3).join(", ") + (list.length > 3 ? ` and ${list.length - 3} more` : "") : "");
  const questCount = (qc.data ?? []).length;
  const badgeNames = (badges.data ?? []).map((b) => b.name);
  const friendNames = (friendRows.data ?? []).map((f) => f.first_name).filter(Boolean);
  const rank = (ahead.count ?? 0) + 1;
  const rows = [
    { icon: "quests", colour: "#8c6bff", title: `${questCount} ${questCount === 1 ? "quest" : "quests"} finished`, sub: `${xp.toLocaleString("en-US")} XP and ${points.toLocaleString("en-US")} points earned` },
    { icon: "badges", colour: "#4cd3ff", title: `${badgeNames.length} ${badgeNames.length === 1 ? "badge" : "badges"} earned`, sub: names(badgeNames) || "Finish a collection to earn the first one" },
    { icon: "friends", colour: "#ff5b3a", title: `${friendNames.length} ${friendNames.length === 1 ? "friend" : "friends"} made`, sub: names(friendNames) || "Invite someone to play along" },
    { icon: "prizes", colour: "#d4ff3a", title: `${redeemed.length} ${redeemed.length === 1 ? "prize" : "prizes"} collected`, sub: names(redeemed.map((t) => rewardName.get(t.reward_id) ?? "Prize")) || "Nothing collected at a stand yet" },
    { icon: "rank", colour: "#ffc83a", title: `Rank ${rank} of ${total.count ?? rank}`, sub: `${fan.streak} day streak${topBrand ? `, most quests with ${topBrand[0]}` : ""}` },
  ];
  const headline = questCount > 0 ? "We saw more than we planned." : "The first quest is still waiting.";
  const share = `My ${event.name} recap on SIDEQUEST: ${questCount} quests, ${xp.toLocaleString("en-US")} XP, ${badgeNames.length} badges, rank ${rank}.`;
  return {
    eventName: event.name,
    tag: `${event.name}, ${days} ${days === 1 ? "day" : "days"}`,
    headline,
    pics,
    stats: [
      { n: questCount, label: "quests" },
      { n: badgeNames.length, label: "badges" },
      { n: friendNames.length, label: "friends" },
    ],
    rows,
    line: `${xp.toLocaleString("en-US")} XP, ${points.toLocaleString("en-US")} points, rank ${rank} of ${total.count ?? rank}`,
    share,
    top: { streak: fan.streak, points: fan.points } as Top,
  };
}
export type RecapData = Awaited<ReturnType<typeof loadRecap>>;
