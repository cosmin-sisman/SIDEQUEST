"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { authClient } from "@/lib/supabase/server";
import { db } from "@/lib/supabase/admin";
import { EVENT_COOKIE, consoleEvent, requireStaff, staffHome } from "@/lib/session";
import { approveCompletion, rejectCompletion } from "@/lib/engine";
import { levelFor } from "@/lib/levels";

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const n = (fd: FormData, k: string, d = 0) => {
  const v = Number(s(fd, k));
  return Number.isFinite(v) ? v : d;
};
const slug = (v: string) => v.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
const fresh = () => revalidatePath("/console", "layout");

export type FormState = { error?: string; ok?: string } | null;

// ---------- session ----------
export async function signIn(_: FormState, fd: FormData): Promise<FormState> {
  const email = s(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  if (!email || !password) return { error: "Enter your work email and password." };
  const sb = await authClient();
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error || !data.user) return { error: "That email and password do not match." };
  const { data: staff } = await db().from("staff").select("role").eq("user_id", data.user.id).maybeSingle();
  if (!staff) {
    await sb.auth.signOut();
    return { error: "This account has no console access." };
  }
  redirect(staffHome(staff.role));
}

export async function signOut() {
  const sb = await authClient();
  await sb.auth.signOut();
  redirect("/console/sign-in");
}

// ---------- events ----------
export async function openEvent(fd: FormData) {
  await requireStaff();
  const id = s(fd, "id");
  const { data } = await db().from("events").select("id").eq("id", id).maybeSingle();
  if (data) (await cookies()).set(EVENT_COOKIE, data.id, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30 });
  redirect("/console");
}

export async function setEventStatus(fd: FormData) {
  await requireStaff();
  const status = s(fd, "status");
  if (!["draft", "live", "ended"].includes(status)) return;
  await db().from("events").update({ status }).eq("id", s(fd, "id"));
  fresh();
}

export async function createEvent(_: FormState, fd: FormData): Promise<FormState> {
  const staff = await requireStaff();
  const name = s(fd, "name");
  if (name.length < 3) return { error: "Give the event a name (3 letters or more)." };
  const starts = s(fd, "starts_at");
  const ends = s(fd, "ends_at");
  if (starts && ends && new Date(ends) < new Date(starts)) return { error: "The end date is before the start date." };
  let id = slug(name) || `event-${Date.now().toString(36)}`;
  const { data: taken } = await db().from("events").select("id").eq("id", id).maybeSingle();
  if (taken) id = `${id}-${Date.now().toString(36).slice(-4)}`;
  const { error } = await db().from("events").insert({
    id, name, kind: s(fd, "kind") || "festival", city: s(fd, "city") || null, venue: s(fd, "venue") || null,
    starts_at: starts ? new Date(starts).toISOString() : null, ends_at: ends ? new Date(ends).toISOString() : null,
    description: s(fd, "description") || null, status: "draft", organizer: staff.org,
  });
  if (error) return { error: `Could not create the event: ${error.message}` };
  fresh();
  redirect("/console/events");
}

// ---------- live ops ----------
export async function setDensity(fd: FormData) {
  await requireStaff();
  const ev = await consoleEvent();
  const density = s(fd, "density");
  if (!["free", "busy", "full"].includes(density)) return;
  await db().from("places").update({ density }).eq("id", s(fd, "id")).eq("event_id", ev.id);
  fresh();
}

const NEXT: Record<string, { from: string[]; to: string }> = {
  approve: { from: ["pending", "draft"], to: "live" },
  pause: { from: ["live"], to: "paused" },
  resume: { from: ["paused"], to: "live" },
  end: { from: ["live", "paused"], to: "ended" },
};

export async function questAction(fd: FormData) {
  const staff = await requireStaff();
  const ev = await consoleEvent();
  const id = s(fd, "id");
  const op = s(fd, "op");
  if (NEXT[op]) {
    await db().from("quests").update({ status: NEXT[op].to }).eq("id", id).eq("event_id", ev.id).in("status", NEXT[op].from);
  } else if (op === "delete") {
    const { data: q } = await db().from("quests").select("id").eq("id", id).eq("event_id", ev.id).in("status", ["draft", "pending"]).maybeSingle();
    if (q) {
      await db().from("quest_steps").delete().eq("quest_id", id);
      await db().from("quests").delete().eq("id", id);
    }
  } else if (op === "duplicate") {
    const { data: q } = await db().from("quests").select("*").eq("id", id).eq("event_id", ev.id).maybeSingle();
    if (q) {
      const nid = `${q.id.slice(0, 40)}-copy-${Date.now().toString(36).slice(-5)}`;
      const { created_at: _c, ...rest } = q;
      const { error } = await db().from("quests").insert({ ...rest, id: nid, title: `${q.title} (copy)`, status: "draft", featured: false, created_by: staff.id });
      if (!error) {
        const { data: steps } = await db().from("quest_steps").select("*").eq("quest_id", id);
        if (steps?.length) await db().from("quest_steps").insert(steps.map((st) => ({ ...st, id: `${nid}-s${st.idx}`, quest_id: nid })));
      }
    }
  }
  fresh();
}

export async function startMoment(fd: FormData) {
  const staff = await requireStaff();
  const ev = await consoleEvent();
  const questId = s(fd, "quest_id");
  const minutes = Math.min(120, Math.max(1, n(fd, "minutes", 10)));
  const { data: q } = await db().from("quests").select("id, title, brand").eq("id", questId).eq("event_id", ev.id).maybeSingle();
  if (!q) return;
  const now = Date.now();
  await db().from("live_moments").insert({
    event_id: ev.id, quest_id: q.id, title: s(fd, "title") || q.title, started_by: staff.id,
    starts_at: new Date(now).toISOString(), ends_at: new Date(now + minutes * 60000).toISOString(),
  });
  await db().from("feed").insert({ event_id: ev.id, kind: "live", first_name: staff.name.split(" ")[0], text: `started a live moment: ${q.title}`, meta: { quest_id: q.id, minutes } });
  fresh();
}

export async function endMoment(fd: FormData) {
  await requireStaff();
  const ev = await consoleEvent();
  await db().from("live_moments").update({ ends_at: new Date().toISOString() }).eq("id", s(fd, "id")).eq("event_id", ev.id);
  fresh();
}

export async function announce(fd: FormData) {
  await requireStaff();
  const ev = await consoleEvent();
  const title = s(fd, "title");
  if (!title) return;
  await db().from("inbox").insert({ fan_id: null, kind: "push", title, body: s(fd, "body") || null, href: s(fd, "href") || "/today" });
  await db().from("feed").insert({ event_id: ev.id, kind: "announce", first_name: ev.name, text: title, meta: {} });
  fresh();
}

// ---------- rewards ----------
export async function adjustStock(fd: FormData) {
  await requireStaff();
  const ev = await consoleEvent();
  const { data: r } = await db().from("rewards").select("id, stock, stock_total, held").eq("id", s(fd, "id")).eq("event_id", ev.id).maybeSingle();
  if (!r) return;
  const cur = r.stock ?? 0;
  const next = fd.get("set") != null && s(fd, "set") !== "" ? Math.max(r.held, n(fd, "set", cur)) : Math.max(r.held, cur + n(fd, "delta", 0));
  await db().from("rewards").update({ stock: next, stock_total: Math.max(0, (r.stock_total ?? cur) + (next - cur)) }).eq("id", r.id);
  fresh();
}

export async function setRewardStatus(fd: FormData) {
  await requireStaff();
  const ev = await consoleEvent();
  const status = s(fd, "status");
  if (!["live", "paused", "draft"].includes(status)) return;
  await db().from("rewards").update({ status }).eq("id", s(fd, "id")).eq("event_id", ev.id);
  fresh();
}

export async function saveReward(_: FormState, fd: FormData): Promise<FormState> {
  await requireStaff();
  const ev = await consoleEvent();
  const name = s(fd, "name");
  if (name.length < 2) return { error: "Give the reward a name." };
  const kind = ["prize", "shop", "perk"].includes(s(fd, "kind")) ? s(fd, "kind") : "prize";
  const row = {
    name, kind, brand: s(fd, "brand") || null, description: s(fd, "description") || null, img: s(fd, "img") || null,
    cost_points: Math.max(0, n(fd, "cost_points")), hold_minutes: Math.max(1, n(fd, "hold_minutes", 30)), fallback_points: Math.max(0, n(fd, "fallback_points")),
    pickup_place_id: s(fd, "pickup_place_id") || null,
  };
  const id = s(fd, "id");
  if (id) {
    const { error } = await db().from("rewards").update(row).eq("id", id).eq("event_id", ev.id);
    if (error) return { error: error.message };
    fresh();
    return { ok: "Saved." };
  }
  const stock = Math.max(0, n(fd, "stock"));
  const { error } = await db().from("rewards").insert({ ...row, id: `${slug(name) || "reward"}-${Date.now().toString(36).slice(-4)}`, event_id: ev.id, stock, stock_total: stock, held: 0, status: "live" });
  if (error) return { error: error.message };
  fresh();
  return { ok: `${name} is in the inventory.` };
}

// ---------- moderation ----------
async function inEvent(completionId: string): Promise<boolean> {
  const ev = await consoleEvent();
  const { data: c } = await db().from("completions").select("quest_id").eq("id", completionId).maybeSingle();
  if (!c) return false;
  const { data: q } = await db().from("quests").select("id").eq("id", c.quest_id).eq("event_id", ev.id).maybeSingle();
  return !!q;
}

export async function approveProof(fd: FormData) {
  const staff = await requireStaff();
  const id = s(fd, "id");
  if (await inEvent(id)) await approveCompletion(id, staff.id);
  fresh();
}

export async function rejectProof(fd: FormData) {
  const staff = await requireStaff();
  const id = s(fd, "id");
  if (await inEvent(id)) await rejectCompletion(id, staff.id, s(fd, "reason") || "not_verified");
  fresh();
}

// ---------- push ----------
export async function sendPush(_: FormState, fd: FormData): Promise<FormState> {
  await requireStaff();
  const ev = await consoleEvent();
  const title = s(fd, "title");
  if (title.length < 3) return { error: "Write a title (3 letters or more)." };
  const base = { kind: "push", title, body: s(fd, "body") || null, href: s(fd, "href") || "/today" };
  const audience = s(fd, "audience") || "everyone";
  if (audience === "everyone") {
    const { error } = await db().from("inbox").insert({ ...base, fan_id: null });
    if (error) return { error: error.message };
    fresh();
    return { ok: "Sent to everyone." };
  }
  let ids: string[] = [];
  if (audience.startsWith("level:")) {
    const level = audience.slice(6);
    const { data } = await db().from("fans").select("id, xp").eq("status", "active").limit(5000);
    ids = (data ?? []).filter((f) => levelFor(f.xp).name === level).map((f) => f.id);
  } else if (audience.startsWith("quest:")) {
    const { data: q } = await db().from("quests").select("id").eq("id", audience.slice(6)).eq("event_id", ev.id).maybeSingle();
    if (q) {
      const { data } = await db().from("completions").select("fan_id").eq("quest_id", q.id).limit(5000);
      ids = [...new Set((data ?? []).map((c) => c.fan_id))];
    }
  }
  if (!ids.length) return { error: "Nobody matches that audience yet." };
  const { error } = await db().from("inbox").insert(ids.map((fan_id) => ({ ...base, fan_id })));
  if (error) return { error: error.message };
  fresh();
  return { ok: `Sent to ${ids.length} ${ids.length === 1 ? "fan" : "fans"}.` };
}
