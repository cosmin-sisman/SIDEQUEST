import "server-only";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { db } from "@/lib/supabase/admin";
import { currentEvent } from "@/lib/session";
import { getProgress } from "@/lib/engine";
import { questHref } from "@/lib/routes";
import { LEVELS, levelFor } from "@/lib/levels";
import { obj, type Fan, type Place, type Reward, type Ticket } from "@/lib/types";

const TZ = "Europe/Bucharest";
const dayKey = (d: Date | string) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(d));
export const clock = (d: Date | string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit" }).format(new Date(d));
export const dayLabel = (d: Date | string) => {
  const k = dayKey(d);
  if (k === dayKey(new Date())) return "Today";
  if (k === dayKey(new Date(Date.now() - 86400000))) return "Yesterday";
  return new Intl.DateTimeFormat("en-GB", { timeZone: TZ, weekday: "long", day: "numeric", month: "long" }).format(new Date(d));
};
export const dateLabel = (d: Date | string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "numeric", month: "short" }).format(new Date(d));

/** Header numbers every screen of this zone shows. Re-read so they are fresh after refunds / spends. */
export async function fanHeader(fan: Fan) {
  const { data } = await db().from("fans").select("*").eq("id", fan.id).maybeSingle();
  const f = data ?? fan;
  return { fan: f, points: f.points, xp: f.xp, streak: f.streak, level: levelFor(f.xp) };
}
export type Header = Awaited<ReturnType<typeof fanHeader>>;

/** Held tickets whose time ran out: mark expired, release the hold, give shop points back. */
export async function releaseExpired(fanId: string) {
  const { data: gone } = await db()
    .from("tickets")
    .update({ status: "expired" })
    .eq("fan_id", fanId)
    .eq("status", "held")
    .lt("expires_at", new Date().toISOString())
    .select("id, reward_id, source");
  for (const t of gone ?? []) {
    const { data: r } = await db().from("rewards").select("held, name, cost_points").eq("id", t.reward_id).maybeSingle();
    if (!r) continue;
    await db().from("rewards").update({ held: Math.max(0, r.held - 1) }).eq("id", t.reward_id);
    if (t.source === "shop" && (r.cost_points ?? 0) > 0) {
      await db().rpc("award", { p_fan: fanId, p_xp: 0, p_points: r.cost_points ?? 0, p_reason: `Refund: ${r.name}`, p_ref: t.reward_id });
    }
  }
}

export type TicketView = {
  id: string;
  code: string;
  status: string;
  source: string;
  expiresAt: string | null;
  redeemedAt: string | null;
  stand: string | null;
  name: string;
  description: string | null;
  img: string | null;
  brand: string | null;
  place: string | null;
  placeKind: string | null;
};

function viewOf(t: Ticket, r: Reward | undefined, p: Place | undefined): TicketView {
  return {
    id: t.id, code: t.code, status: t.status, source: t.source, expiresAt: t.expires_at, redeemedAt: t.redeemed_at, stand: t.stand,
    name: r?.name ?? "Prize", description: r?.description ?? null, img: r?.img ?? null, brand: r?.brand ?? null,
    place: p?.name ?? null, placeKind: p?.kind ?? null,
  };
}

async function ticketViews(tickets: Ticket[]): Promise<TicketView[]> {
  if (!tickets.length) return [];
  const { data: rewards } = await db().from("rewards").select("*").in("id", [...new Set(tickets.map((t) => t.reward_id))]);
  const placeIds = [...new Set((rewards ?? []).map((r) => r.pickup_place_id).filter((x): x is string => !!x))];
  const { data: places } = placeIds.length ? await db().from("places").select("*").in("id", placeIds) : { data: [] as Place[] };
  const rm = new Map((rewards ?? []).map((r) => [r.id, r]));
  const pm = new Map((places ?? []).map((p) => [p.id, p]));
  return tickets.map((t) => {
    const r = rm.get(t.reward_id);
    return viewOf(t, r, r?.pickup_place_id ? pm.get(r.pickup_place_id) : undefined);
  });
}

export type LedgerRow = { key: string; at: string; title: string; sub: string; points: number; xp: number };

/** award() writes one ledger row per currency: show them as one line per reason. */
function mergeLedger(rows: { id: number; created_at: string; delta: number; kind: string; reason: string; ref: string | null }[]): LedgerRow[] {
  const out: LedgerRow[] = [];
  const seen = new Map<string, LedgerRow>();
  for (const r of rows) {
    const k = `${r.reason}|${r.ref ?? ""}|${r.created_at.slice(0, 19)}`;
    let row = seen.get(k);
    if (!row) {
      const i = r.reason.indexOf(": ");
      row = { key: `${r.id}`, at: r.created_at, title: i > 0 ? r.reason.slice(i + 2) : r.reason, sub: i > 0 ? r.reason.slice(0, i) : "", points: 0, xp: 0 };
      seen.set(k, row);
      out.push(row);
    }
    if (r.kind === "xp") row.xp += r.delta;
    else row.points += r.delta;
  }
  return out;
}

export async function loadWallet(fan: Fan, tabParam?: string) {
  await releaseExpired(fan.id);
  const tab = tabParam === "used" || tabParam === "expired" ? tabParam : "prizes";
  const [head, { data: tickets }, { data: ledger }, progress, event] = await Promise.all([
    fanHeader(fan),
    db().from("tickets").select("*").eq("fan_id", fan.id).order("created_at", { ascending: false }),
    db().from("ledger").select("*").eq("fan_id", fan.id).order("created_at", { ascending: false }).limit(12),
    getProgress(fan.id),
    currentEvent(),
  ]);
  const all = await ticketViews(tickets ?? []);
  const held = all.filter((t) => t.status === "held").sort((a, b) => (a.expiresAt ?? "9").localeCompare(b.expiresAt ?? "9"));
  const used = all.filter((t) => t.status === "redeemed");
  const expired = all.filter((t) => t.status === "expired" || t.status === "cancelled");

  // "Almost yours": prizes at the end of live quests the fan has not finished yet (started ones first).
  const { data: quests } = await db().from("quests").select("id, title, form, reward_id, sort").eq("event_id", event.id).eq("status", "live").not("reward_id", "is", null).order("sort");
  const open = (quests ?? []).filter((q) => !progress.quests[q.id]);
  let almost: { key: string; name: string; img: string | null; sub: string; href: string; started: boolean }[] = [];
  if (open.length) {
    const [{ data: steps }, { data: rewards }] = await Promise.all([
      db().from("quest_steps").select("id, quest_id").in("quest_id", open.map((q) => q.id)),
      db().from("rewards").select("id, name, img, stock, held").in("id", open.map((q) => q.reward_id as string)),
    ]);
    const rm = new Map((rewards ?? []).map((r) => [r.id, r]));
    almost = open
      .map((q) => {
        const mine = (steps ?? []).filter((s) => s.quest_id === q.id);
        const done = mine.filter((s) => progress.steps[s.id] === "passed").length;
        const left = Math.max(0, mine.length - done);
        const r = rm.get(q.reward_id as string);
        return {
          key: q.id, name: r?.name ?? "Prize", img: r?.img ?? null, started: done > 0, href: questHref(q),
          sub: `${done > 0 ? "Finish" : "Start"} ${q.title}, ${left} ${left === 1 ? "step" : "steps"} to go`,
        };
      })
      .sort((a, b) => Number(b.started) - Number(a.started))
      .slice(0, 2);
  }
  return { ...head, tab, held, used, expired, list: tab === "used" ? used : tab === "expired" ? expired : held, almost, lately: mergeLedger(ledger ?? []).slice(0, 3) };
}
export type WalletData = Awaited<ReturnType<typeof loadWallet>>;

export async function loadPrize(fan: Fan, id?: string) {
  await releaseExpired(fan.id);
  let ticket: Ticket | null = null;
  if (id) {
    ticket = (await db().from("tickets").select("*").eq("id", id).eq("fan_id", fan.id).maybeSingle()).data;
    if (!ticket) notFound();
  } else {
    ticket = (await db().from("tickets").select("*").eq("fan_id", fan.id).eq("status", "held").order("expires_at").limit(1).maybeSingle()).data;
  }
  const head = await fanHeader(fan);
  if (!ticket) return { ...head, ticket: null, qr: "", qrFile: "" };
  const [view] = await ticketViews([ticket]);
  const qr = await QRCode.toString(ticket.code, { type: "svg", margin: 1, color: { dark: "#100c24", light: "#f7f3ea" } });
  return { ...head, ticket: view, qr, qrFile: `data:image/svg+xml;utf8,${encodeURIComponent(qr)}` };
}
export type PrizeData = Awaited<ReturnType<typeof loadPrize>>;

export type ShopItem = {
  id: string; name: string; description: string | null; img: string | null; brand: string | null; kind: string; category: string;
  cost: number; left: number | null; affordable: boolean; level: string | null; locked: boolean; note: string;
};

const categoryOf = (r: Reward) => String(obj(r.data).category ?? (r.kind === "perk" ? "Perks" : "Items"));
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function itemOf(r: Reward, points: number, xp: number): ShopItem {
  const d = obj(r.data);
  const level = d.level ?? d.min_level ?? null;
  const need = level ? LEVELS.find((l) => l.name.toLowerCase() === String(level).toLowerCase()) : null;
  const left = r.stock == null ? null : Math.max(0, r.stock - r.held);
  const cost = r.cost_points ?? 0;
  return {
    id: r.id, name: r.name, description: r.description, img: r.img, brand: r.brand, kind: r.kind, category: categoryOf(r), cost, left,
    affordable: points >= cost, level: need?.name ?? null, locked: !!need && xp < need.min,
    note: left == null ? (typeof d.note === "string" && d.note ? d.note : "Always available") : left === 0 ? "Sold out" : `${left} left`,
  };
}

export async function loadShop(fan: Fan, cat?: string) {
  const [head, event] = await Promise.all([fanHeader(fan), currentEvent()]);
  const { data } = await db().from("rewards").select("*").eq("event_id", event.id).in("kind", ["shop", "perk"]).eq("status", "live").order("sort").order("cost_points");
  const all = (data ?? []).map((r) => itemOf(r, head.points, head.xp));
  const cats = [...new Set(all.map((i) => i.category))].map((c) => ({ label: c, slug: slug(c) }));
  const active = cats.find((c) => c.slug === cat)?.slug ?? "";
  return { ...head, cats, active, items: active ? all.filter((i) => slug(i.category) === active) : all, eventName: event.name };
}
export type ShopData = Awaited<ReturnType<typeof loadShop>>;

export async function loadShopItem(fan: Fan, id?: string, err?: string) {
  const [head, event] = await Promise.all([fanHeader(fan), currentEvent()]);
  let reward: Reward | null = null;
  if (id) reward = (await db().from("rewards").select("*").eq("id", id).in("kind", ["shop", "perk"]).maybeSingle()).data;
  else reward = (await db().from("rewards").select("*").eq("event_id", event.id).in("kind", ["shop", "perk"]).eq("status", "live").order("sort").limit(1).maybeSingle()).data;
  if (!reward) notFound();
  const place = reward.pickup_place_id ? (await db().from("places").select("*").eq("id", reward.pickup_place_id).maybeSingle()).data : null;
  const item = itemOf(reward, head.points, head.xp);
  const mins = reward.hold_minutes ?? 0;
  const hold = mins >= 120 ? `${Math.round(mins / 60)} hours` : mins > 0 ? `${mins} minutes` : null;
  return {
    ...head, item, live: reward.status === "live", place: place?.name ?? null, placeKind: place?.kind ?? null, eventName: event.name, hold,
    after: head.points - item.cost, short: Math.max(0, item.cost - head.points), error: err ?? null,
  };
}
export type ShopItemData = Awaited<ReturnType<typeof loadShopItem>>;

/** Perk copy per level is product config, not event content. */
export const PERKS: Record<string, string[]> = {
  Bronze: ["Play every quest", "Earn points and prizes"],
  Silver: ["Fast lane at partner bars", "One bonus weekly quest"],
  Gold: ["VIP viewing deck at events", "Drops open 10 minutes early for you"],
  Platinum: ["Backstage tours", "A meet and greet draw every season"],
};
export const MEDAL: Record<string, string> = { Bronze: "#d99a6c", Silver: "#c9cbe0", Gold: "#ffc83a", Platinum: "#4cd3ff" };

export async function loadLevels(fan: Fan) {
  const [head, event, progress] = await Promise.all([fanHeader(fan), currentEvent(), getProgress(fan.id)]);
  const { data: quests } = await db().from("quests").select("id, title, form, xp, img, summary").eq("event_id", event.id).eq("status", "live").order("xp", { ascending: false });
  const fastest = (quests ?? []).filter((q) => !progress.quests[q.id]).slice(0, 2).map((q) => ({ key: q.id, title: q.title, xp: q.xp, img: q.img, sub: q.summary ?? "", href: questHref(q) }));
  const ladder = LEVELS.map((l, i) => ({
    name: l.name, min: l.min, medal: MEDAL[l.name] ?? l.colour, perks: PERKS[l.name] ?? [],
    state: i < head.level.index ? ("reached" as const) : i === head.level.index ? ("here" as const) : ("locked" as const),
  }));
  return { ...head, ladder, fastest };
}
export type LevelsData = Awaited<ReturnType<typeof loadLevels>>;

/** Grant badges whose row carries a rule in `data`: {quests: n}, {xp: n}, {streak: n}, {friends: n}, {prizes: n}, {collection: "<quest id>"}. Every key present must hold. */
const RULE_KEYS = ["quests", "xp", "streak", "friends", "prizes", "collection"];
async function grantBadges(fan: Fan, badges: { id: string; data: unknown }[], have: Set<string>) {
  const pending = badges.filter((b) => !have.has(b.id) && Object.keys(obj(b.data as never)).some((k) => RULE_KEYS.includes(k)));
  if (!pending.length) return false;
  const [q, f, p] = await Promise.all([
    db().from("quest_completions").select("quest_id").eq("fan_id", fan.id),
    db().from("friendships").select("friend_id", { count: "exact", head: true }).eq("fan_id", fan.id),
    db().from("tickets").select("id", { count: "exact", head: true }).eq("fan_id", fan.id).eq("status", "redeemed"),
  ]);
  const done = new Set((q.data ?? []).map((r) => r.quest_id));
  const stat: Record<string, number> = { quests: done.size, xp: fan.xp, streak: fan.streak, friends: f.count ?? 0, prizes: p.count ?? 0 };
  const earned = pending.filter((b) => {
    const rule = obj(b.data as never);
    const keys = RULE_KEYS.filter((k) => rule[k] != null);
    return (
      keys.length > 0 &&
      keys.every((k) => {
        if (k === "collection") return [rule[k]].flat().every((id) => done.has(String(id)));
        const need = Number(rule[k]);
        return Number.isFinite(need) && stat[k] >= need;
      })
    );
  });
  if (!earned.length) return false;
  await db().from("fan_badges").upsert(earned.map((b) => ({ fan_id: fan.id, badge_id: b.id })), { onConflict: "fan_id,badge_id", ignoreDuplicates: true });
  return true;
}

export async function loadBadges(fan: Fan) {
  const head = await fanHeader(fan);
  const { data: badges } = await db().from("badges").select("*").order("sort");
  let { data: mine } = await db().from("fan_badges").select("*").eq("fan_id", fan.id);
  if (await grantBadges(head.fan, badges ?? [], new Set((mine ?? []).map((m) => m.badge_id)))) {
    mine = (await db().from("fan_badges").select("*").eq("fan_id", fan.id)).data;
  }
  const at = new Map((mine ?? []).map((m) => [m.badge_id, m.earned_at]));
  const list = (badges ?? []).map((b) => ({
    id: b.id, name: b.name, description: b.description ?? "", icon: b.icon ?? "medal", colour: b.colour ?? "#d4ff3a",
    earned: at.has(b.id), earnedAt: at.get(b.id) ?? null,
  }));
  const earned = list.filter((b) => b.earned).sort((a, b) => (b.earnedAt ?? "").localeCompare(a.earnedAt ?? ""));
  const latest = earned[0] ?? null;
  return {
    ...head, list, earnedCount: earned.length, total: list.length, latest,
    latestLabel: latest?.earnedAt ? (dayLabel(latest.earnedAt) === "Today" ? "New today" : `Earned ${dateLabel(latest.earnedAt)}`) : "",
    next: list.find((b) => !b.earned) ?? null,
  };
}
export type BadgesData = Awaited<ReturnType<typeof loadBadges>>;

export async function loadHistory(fan: Fan, fParam?: string) {
  const filter = fParam === "points" || fParam === "xp" || fParam === "prizes" ? fParam : "all";
  const [head, { data: ledger }, { data: tickets }] = await Promise.all([
    fanHeader(fan),
    db().from("ledger").select("*").eq("fan_id", fan.id).order("created_at", { ascending: false }).limit(400),
    db().from("tickets").select("*").eq("fan_id", fan.id).order("created_at", { ascending: false }),
  ]);
  const rows = ledger ?? [];
  let lines: (LedgerRow & { note?: string })[];
  if (filter === "prizes") {
    lines = (await ticketViews(tickets ?? [])).map((t, i) => ({
      key: t.id, at: (tickets ?? [])[i].created_at, title: t.name, points: 0, xp: 0,
      sub: t.source === "shop" ? "Shop" : "Quest prize",
      note: t.status === "held" ? "Held" : t.status === "redeemed" ? "Collected" : t.status === "expired" ? "Expired" : "Cancelled",
    }));
  } else {
    lines = mergeLedger(rows.filter((r) => filter === "all" || (filter === "xp" ? r.kind === "xp" : r.kind !== "xp")));
  }
  const groups: { label: string; rows: typeof lines }[] = [];
  for (const l of lines) {
    const label = dayLabel(l.at);
    const g = groups[groups.length - 1];
    if (g && g.label === label) g.rows.push(l);
    else groups.push({ label, rows: [l] });
  }

  // Header: XP earned per week for the last five weeks, this month against the one before.
  const now = Date.now();
  const xpRows = rows.filter((r) => r.kind === "xp" && r.delta > 0);
  const weeks = [4, 3, 2, 1, 0].map((w) => {
    const from = now - (w + 1) * 7 * 86400000;
    const to = now - w * 7 * 86400000;
    return { label: w === 0 ? "Now" : `W${5 - w}`, xp: xpRows.filter((r) => { const t = new Date(r.created_at).getTime(); return t > from && t <= to; }).reduce((s, r) => s + r.delta, 0) };
  });
  const month = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit" }).format(d);
  const thisKey = month(new Date());
  const prev = new Date(); prev.setDate(0);
  const prevKey = month(prev);
  const monthXp = xpRows.filter((r) => month(new Date(r.created_at)) === thisKey).reduce((s, r) => s + r.delta, 0);
  const prevXp = xpRows.filter((r) => month(new Date(r.created_at)) === prevKey).reduce((s, r) => s + r.delta, 0);
  const pointRows = rows.filter((r) => r.kind !== "xp");
  return {
    ...head, filter, groups, weeks, monthXp,
    trend: prevXp > 0 ? { pct: Math.round(((monthXp - prevXp) / prevXp) * 100), on: new Intl.DateTimeFormat("en-GB", { month: "long" }).format(prev) } : null,
    earnedPoints: pointRows.filter((r) => r.delta > 0).reduce((s, r) => s + r.delta, 0),
    spentPoints: -pointRows.filter((r) => r.delta < 0).reduce((s, r) => s + r.delta, 0),
  };
}
export type HistoryData = Awaited<ReturnType<typeof loadHistory>>;
