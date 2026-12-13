import "server-only";
import { cookies } from "next/headers";
import { readFileSync } from "node:fs";
import { join } from "node:path";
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

/** The app version from package.json (shown on /settings); empty when it cannot be read. */
function appVersion(): string {
  try {
    return String(JSON.parse(readFileSync(join(process.cwd(), "package.json"), "utf8")).version ?? "");
  } catch {
    return process.env.npm_package_version ?? "";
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
    d.from("completions").select("id, created_at, status, step_id, quest_id").eq("fan_id", fan.id).in("status", ["passed", "review"]).order("created_at", { ascending: false }).limit(3),
  ]);
  const recent = featured.data ?? [];
  const [stepRows, questRows] = await Promise.all([
    recent.length ? d.from("quest_steps").select("id, title, xp, img").in("id", recent.map((c) => c.step_id)) : Promise.resolve({ data: [] as { id: string; title: string; xp: number; img: string | null }[] }),
    recent.length ? d.from("quests").select("id, title, img").in("id", recent.map((c) => c.quest_id)) : Promise.resolve({ data: [] as { id: string; title: string; img: string | null }[] }),
  ]);
  const today = dayMonth(new Date().toISOString());
  const held = await d.from("tickets").select("id, rewards(name)").eq("fan_id", fan.id).eq("status", "held");
  const prizes = (held.data ?? []).map((t: any) => (t.rewards?.name ?? "A prize") as string);
  const lately = recent.map((c) => {
    const step = (stepRows.data ?? []).find((x) => x.id === c.step_id);
    const quest = (questRows.data ?? []).find((x) => x.id === c.quest_id);
    const day = dayMonth(c.created_at);
    return {
      id: c.id,
      title: step?.title ?? quest?.title ?? "A quest step",
      sub: [quest?.title, day === today ? "today" : day].filter(Boolean).join(", "),
      when: day,
      img: (step?.img ?? quest?.img ?? null) as string | null,
      amount: c.status === "review" ? "in review" : step?.xp ? `+${fmt(step.xp)} XP` : "done",
    };
  });
  const notif = obj(obj(fan.settings).notifications);
  const level = levelFor(fan.xp);
  const settings = obj(fan.settings);
  const badges = (myBadges.data ?? []).map((b: any) => ({ id: b.badge_id as string, name: (b.badges?.name ?? "Badge") as string, colour: (b.badges?.colour ?? "#d4ff3a") as string, icon: (b.badges?.icon ?? "") as string }));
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
    version: appVersion(),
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

/** Real numbers for the desktop welcome hero: who plays, where, and how many kinds of proof exist. */
export async function welcomeStats() {
  const d = db();
  const [count, latest, event, proofs] = await Promise.all([
    d.from("fans").select("id", { count: "exact", head: true }),
    d.from("fans").select("id, first_name, colour").not("first_name", "is", null).order("created_at", { ascending: false }).limit(4),
    d.from("events").select("name, img, status").order("status", { ascending: false }).order("starts_at").limit(5),
    d.from("quest_steps").select("proof_type"),
  ]);
  const ev = (event.data ?? []).find((e) => e.status === "live") ?? (event.data ?? [])[0] ?? null;
  return {
    fanCount: count.count ?? 0,
    fanCountText: fmt(count.count ?? 0),
    faces: (latest.data ?? []).filter((f) => f.first_name).map((f) => ({ id: f.id, letter: (f.first_name as string)[0].toUpperCase(), colour: f.colour })),
    eventName: ev?.name ?? "",
    eventImg: (ev?.img ?? null) as string | null,
    proofKinds: new Set((proofs.data ?? []).map((p) => p.proof_type)).size,
  };
}
export type WelcomeStats = Awaited<ReturnType<typeof welcomeStats>>;
