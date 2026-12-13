import "server-only";
import QRCode from "qrcode";
import { db } from "@/lib/supabase/admin";
import { today } from "@/lib/engine";
import type { FeedItem } from "@/lib/types";

export type WallItem = Pick<FeedItem, "id" | "kind" | "first_name" | "colour" | "text" | "created_at">;
export type WallData = {
  eventId: string | null;
  eventName: string;
  day: string;
  items: WallItem[];
  counters: { playing: number; questsToday: number; prizes: number };
  top: { name: string; colour: string; xp: number }[];
  moment: { title: string; artist: string | null; endsAt: string } | null;
  next: { artist: string; stage: string | null; startsAt: string } | null;
  qr: string;
  joinUrl: string;
};

/** Start of today in the event's time zone, as an ISO instant. */
function dayStart(): string {
  const d = today();
  for (const off of ["+03:00", "+02:00"]) {
    const t = new Date(`${d}T00:00:00${off}`);
    if (today(t) === d && today(new Date(t.getTime() - 1000)) !== d) return t.toISOString();
  }
  return new Date(`${d}T00:00:00+02:00`).toISOString();
}

export async function wallData(origin: string): Promise<WallData> {
  const live = await db().from("events").select("id, name").eq("status", "live").order("starts_at").limit(1).maybeSingle();
  const event = live.data ?? (await db().from("events").select("id, name").order("starts_at").limit(1).maybeSingle()).data;
  const now = new Date().toISOString();
  const since = dayStart();
  const joinUrl = `${origin}/welcome`;
  const feedQ = db().from("feed").select("id, kind, first_name, colour, text, created_at").order("created_at", { ascending: false }).limit(20);
  const [feed, playing, quests, prizes, top, moment, next, qr] = await Promise.all([
    event ? feedQ.eq("event_id", event.id) : feedQ,
    db().from("fans").select("id", { count: "exact", head: true }).eq("onboarded", true).eq("status", "active"),
    db().from("quest_completions").select("fan_id", { count: "exact", head: true }).gte("completed_at", since),
    db().from("tickets").select("id", { count: "exact", head: true }).eq("status", "redeemed"),
    db().from("fans").select("first_name, last_name, colour, season_xp").eq("status", "active").eq("onboarded", true).order("season_xp", { ascending: false }).limit(5),
    db().from("live_moments").select("title, artist, ends_at").lte("starts_at", now).gte("ends_at", now).order("starts_at", { ascending: false }).limit(1).maybeSingle(),
    db().from("schedule").select("artist, stage, starts_at").gte("starts_at", now).order("starts_at").limit(1).maybeSingle(),
    QRCode.toDataURL(joinUrl, { margin: 1, width: 240, color: { dark: "#100c24", light: "#f7f3ea" } }),
  ]);
  return {
    eventId: event?.id ?? null,
    eventName: event?.name ?? "",
    day: new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Bucharest", weekday: "long" }).format(new Date()),
    items: feed.data ?? [],
    counters: { playing: playing.count ?? 0, questsToday: quests.count ?? 0, prizes: prizes.count ?? 0 },
    top: (top.data ?? []).map((f) => ({
      name: `${f.first_name || "Fan"}${f.last_name ? ` ${f.last_name.slice(0, 1).toUpperCase()}.` : ""}`,
      colour: f.colour || "#4cd3ff",
      xp: f.season_xp ?? 0,
    })),
    moment: moment.data ? { title: moment.data.title, artist: moment.data.artist, endsAt: moment.data.ends_at } : null,
    next: next.data?.starts_at ? { artist: next.data.artist, stage: next.data.stage, startsAt: next.data.starts_at } : null,
    qr,
    joinUrl: joinUrl.replace(/^https?:\/\//, ""),
  };
}
