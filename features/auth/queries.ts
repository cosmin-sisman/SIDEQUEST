import "server-only";
import { cookies } from "next/headers";
import { db } from "@/lib/supabase/admin";
import { getUser } from "@/lib/session";
import { levelFor, fmt, initials, LEVELS } from "@/lib/levels";
import { obj, type Fan } from "@/lib/types";
import { PENDING_COOKIE, countConnected, setting } from "./config";

export async function pendingCode(): Promise<{ email: string; code?: string; invite?: string; length: number } | null> {
  const raw = (await cookies()).get(PENDING_COOKIE)?.value;
  if (!raw) return null;
  try {
    const p = JSON.parse(raw);
    if (!p || typeof p.email !== "string") return null;
    return { email: p.email, invite: p.invite, length: typeof p.len === "number" && p.len >= 4 && p.len <= 10 ? p.len : 6, code: process.env.DEMO_HINTS === "1" ? p.code : undefined };
  } catch {
    return null;
  }
}

const month = (iso: string) => new Date(iso).toLocaleString("en-GB", { month: "long", timeZone: "UTC" });
export const dayMonth = (iso: string) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });

/** Everything the account screens show about the signed-in fan. */
export async function accountData(fan: Fan) {
  const d = db();
  const [user, quests, myBadges, allBadges, friends, featured] = await Promise.all([
    getUser(),
    d.from("quest_completions").select("quest_id", { count: "exact", head: true }).eq("fan_id", fan.id),
    d.from("fan_badges").select("badge_id, earned_at, badges(id, name, colour, icon, description)").eq("fan_id", fan.id).order("earned_at", { ascending: false }),
    d.from("badges").select("id", { count: "exact", head: true }),
    d.from("friendships").select("friend_id", { count: "exact", head: true }).eq("fan_id", fan.id),
    d.from("ledger").select("id, created_at, delta, kind, reason").eq("fan_id", fan.id).order("created_at", { ascending: false }).limit(3),
  ]);
  const held = await d.from("tickets").select("id, rewards(name)").eq("fan_id", fan.id).eq("status", "held");
  const prizes = (held.data ?? []).map((t: any) => (t.rewards?.name ?? "A prize") as string);
  const lately = (featured.data ?? []).map((l) => ({
    id: l.id,
    title: l.reason,
    when: dayMonth(l.created_at),
    amount: `${l.delta > 0 ? "+" : ""}${fmt(l.delta)} ${l.kind.toLowerCase().includes("xp") ? "XP" : "pts"}`,
  }));
  const notif = obj(obj(fan.settings).notifications);
  const level = levelFor(fan.xp);
  const settings = obj(fan.settings);
  const badges = (myBadges.data ?? []).map((b: any) => ({ id: b.badge_id as string, name: (b.badges?.name ?? "Badge") as string, colour: (b.badges?.colour ?? "#d4ff3a") as string }));
  return {
    id: fan.id,
    firstName: fan.first_name || "You",
    lastName: fan.last_name ?? "",
    fullName: [fan.first_name, fan.last_name].filter(Boolean).join(" ") || "You",
    letter: (fan.first_name?.[0] ?? "?").toUpperCase(),
    initials: initials(fan.first_name, fan.last_name),
    colour: fan.colour,
    city: fan.city ?? "",
    email: user?.email ?? "",
    since: month(fan.created_at),
    tagline: [fan.city, `playing since ${month(fan.created_at)}`].filter(Boolean).join(", "),
    xp: fan.xp,
    xpText: fmt(fan.xp),
    points: fan.points,
    pointsText: fmt(fan.points),
    seasonXpText: fmt(fan.season_xp),
    streak: fan.streak,
    streakText: `${fan.streak} ${fan.streak === 1 ? "day" : "days"}`,
    level,
    levels: LEVELS.map((l, i) => ({ name: l.name, reached: i <= level.index, current: i === level.index })),
    toNextText: level.next ? `${fmt(level.toNext)} XP` : "Top level",
    nextLabel: level.next ? `To ${level.next}` : "Platinum reached",
    questsDone: quests.count ?? 0,
    badgeCount: badges.length,
    badgeTotal: allBadges.count ?? 0,
    badges,
    friendCount: friends.count ?? 0,
    tastes: fan.tastes ?? [],
    tastesText: (fan.tastes ?? []).length ? (fan.tastes.slice(0, 3).join(", ") + (fan.tastes.length > 3 ? ` and ${fan.tastes.length - 3} more` : "")) : "Nothing picked yet",
    connections: obj(fan.connections),
    connectedCount: countConnected(fan.connections),
    permissions: obj(fan.permissions),
    settings,
    birthday: (settings.birthday as string | undefined) ?? "",
    inviteCode: fan.invite_code,
    status: fan.status,
    deleteAfter: fan.delete_after,
    deleteDate: dayMonth(new Date(Date.now() + 30 * 86_400_000).toISOString()),
    lately,
    prizeCount: prizes.length,
    prizesText: prizes.length ? prizes.slice(0, 3).join(", ") : "No unused prizes right now",
    notifSummary: `Quests ${notif.new_quest === false ? "off" : "on"}, weekly email ${notif.email_weekly === false ? "off" : "on"}`,
    set: <T,>(path: string, fallback: T) => setting(settings, path, fallback),
  };
}
export type Account = Awaited<ReturnType<typeof accountData>>;

/** Three live quests for the signed-out welcome screen. */
export async function welcomeQuests() {
  const { data } = await db().from("quests").select("id, title, xp, img").eq("status", "live").not("img", "is", null).order("featured", { ascending: false }).order("sort").limit(3);
  return (data ?? []).map((q) => ({ id: q.id, title: q.title, xp: q.xp, img: q.img as string }));
}
