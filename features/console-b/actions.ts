"use server";

import { randomInt } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/supabase/admin";
import { consoleEvent, requireStaff } from "@/lib/session";
import { obj } from "@/lib/types";

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const n = (fd: FormData, k: string) => {
  const v = s(fd, k);
  if (v === "") return null;
  const x = Number(v);
  return Number.isFinite(x) ? x : null;
};
const iso = (v: string) => {
  if (!v) return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
};
const slug = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "item";
const rand = () => Math.random().toString(36).slice(2, 7);

// ---------- Season ----------
export async function saveSeason(fd: FormData) {
  const staff = await requireStaff();
  const event = await consoleEvent();
  const intent = s(fd, "intent");
  const names = fd.getAll("tier_name").map(String);
  const xps = fd.getAll("tier_xp").map(String);
  const rewards = fd.getAll("tier_reward").map(String);
  let tiers = names.map((name, i) => ({ name: name.trim(), xp: Math.max(0, Number(xps[i]) || 0), reward: (rewards[i] ?? "").trim() }));
  if (intent.startsWith("remove:")) tiers = tiers.filter((_, i) => i !== Number(intent.slice(7)));
  if (intent === "add") tiers.push({ name: "New tier", xp: (tiers.at(-1)?.xp ?? 0) + 1000, reward: "" });
  else tiers = tiers.filter((t) => t.name).sort((a, b) => a.xp - b.xp);

  const id = s(fd, "id");
  const title = s(fd, "title") || "Season";
  const patch = { title, summary: s(fd, "summary") || null, starts_at: iso(s(fd, "starts_at")), ends_at: iso(s(fd, "ends_at")) };
  if (id) {
    const { data: cur } = await db().from("quests").select("data").eq("id", id).eq("event_id", event.id).maybeSingle();
    if (cur) await db().from("quests").update({ ...patch, data: { ...obj(cur.data), tiers } }).eq("id", id);
  } else {
    await db().from("quests").insert({ id: `${slug(title)}-${rand()}`, event_id: event.id, form: "season", status: "draft", created_by: staff.id, ...patch, data: { tiers } });
  }
  revalidatePath("/console/season");
}

export async function resetSeasonXp() {
  await requireStaff(["owner", "organizer"]);
  await db().from("fans").update({ season_xp: 0 }).gt("season_xp", 0);
  revalidatePath("/console/season");
}

// ---------- Places ----------
export async function savePlace(fd: FormData) {
  await requireStaff();
  const event = await consoleEvent();
  const id = s(fd, "id");
  const name = s(fd, "name");
  if (!name) return;
  const clamp = (v: number | null) => (v === null ? null : Math.min(100, Math.max(0, v)));
  const row = {
    name,
    kind: s(fd, "kind") || "stand",
    brand: s(fd, "brand") || null,
    lat: n(fd, "lat"),
    lng: n(fd, "lng"),
    radius_m: n(fd, "radius_m") ?? 80,
    map_x: clamp(n(fd, "map_x")),
    map_y: clamp(n(fd, "map_y")),
    density: ["free", "busy", "full"].includes(s(fd, "density")) ? s(fd, "density") : "free",
  };
  if (id) await db().from("places").update(row).eq("id", id).eq("event_id", event.id);
  else await db().from("places").insert({ ...row, id: `${slug(name)}-${rand()}`, event_id: event.id });
  revalidatePath("/console/places");
}

/** Click on the drawn map: moves one place to that point (percent of the map, 0 to 100). */
export async function movePlace(fd: FormData) {
  await requireStaff();
  const event = await consoleEvent();
  const id = s(fd, "id");
  const x = n(fd, "map_x");
  const y = n(fd, "map_y");
  if (!id || x === null || y === null) return;
  const clamp = (v: number) => Math.round(Math.min(100, Math.max(0, v)) * 10) / 10;
  await db().from("places").update({ map_x: clamp(x), map_y: clamp(y) }).eq("id", id).eq("event_id", event.id);
  revalidatePath("/console/places");
}

export async function deletePlace(fd: FormData) {
  await requireStaff();
  const event = await consoleEvent();
  const id = s(fd, "id");
  const { count } = await db().from("quest_steps").select("id", { count: "exact", head: true }).eq("place_id", id);
  if ((count ?? 0) > 0) return; // steps use it: the screen shows why the button is off
  await db().from("places").delete().eq("id", id).eq("event_id", event.id);
  revalidatePath("/console/places");
}

// ---------- Partners ----------
export async function reviewQuest(fd: FormData) {
  const staff = await requireStaff();
  const event = await consoleEvent();
  const id = s(fd, "id");
  const { data: q } = await db().from("quests").select("id, status, data").eq("id", id).eq("event_id", event.id).maybeSingle();
  if (!q || q.status !== "pending") return;
  if (s(fd, "decision") === "approve") {
    await db().from("quests").update({ status: "live", data: { ...obj(q.data), review_note: null, reviewed_by: staff.name } }).eq("id", id);
  } else {
    await db().from("quests").update({ status: "draft", data: { ...obj(q.data), review_note: s(fd, "note") || "Sent back by the organiser.", reviewed_by: staff.name } }).eq("id", id);
  }
  revalidatePath("/console/partners");
  revalidatePath("/console/quests");
  revalidatePath("/quests");
}

// ---------- Fraud ----------
export async function decideFlag(fd: FormData) {
  const staff = await requireStaff();
  const id = s(fd, "id");
  const uphold = s(fd, "decision") === "uphold";
  const { data: flag } = await db().from("flags").select("id, fan_id").eq("id", id).maybeSingle();
  if (!flag) return;
  await db().from("flags").update({ status: uphold ? "upheld" : "cleared", decided_by: staff.name, decided_at: new Date().toISOString() }).eq("id", id);
  await db().from("fans").update({ status: uphold ? "hold" : "active" }).eq("id", flag.fan_id).in("status", ["active", "hold"]);
  revalidatePath("/console/fraud");
  revalidatePath("/console/fans");
}

export async function holdFan(fd: FormData) {
  const staff = await requireStaff();
  const fan = s(fd, "fan_id");
  if (!fan) return;
  await db().from("flags").insert({ fan_id: fan, rule: "manual_hold", detail: s(fd, "detail") || `Put on hold by ${staff.name}.`, status: "upheld", decided_by: staff.name, decided_at: new Date().toISOString() });
  await db().from("fans").update({ status: "hold" }).eq("id", fan).eq("status", "active");
  revalidatePath("/console/fraud");
  revalidatePath("/console/fans");
}

export async function releaseFan(fd: FormData) {
  const staff = await requireStaff();
  const fan = s(fd, "fan_id");
  if (!fan) return;
  await db().from("fans").update({ status: "active" }).eq("id", fan).eq("status", "hold");
  await db().from("flags").update({ status: "cleared", decided_by: staff.name, decided_at: new Date().toISOString() }).eq("fan_id", fan).in("status", ["open", "upheld"]);
  revalidatePath("/console/fraud");
  revalidatePath("/console/fans");
}

// ---------- Fans ----------
export async function grantFan(fd: FormData) {
  const staff = await requireStaff();
  const fan = s(fd, "fan_id");
  const xp = Math.round(n(fd, "xp") ?? 0);
  const points = Math.round(n(fd, "points") ?? 0);
  if (!fan || (!xp && !points)) return;
  await db().rpc("award", { p_fan: fan, p_xp: xp, p_points: points, p_reason: s(fd, "reason") || `Granted by ${staff.name}`, p_ref: `console:${staff.id}` });
  revalidatePath("/console/fans");
}

// ---------- Team ----------
export type AddMemberState = { ok?: boolean; error?: string; name?: string; pin?: string; standCode?: string };

export async function addMember(_prev: AddMemberState, fd: FormData): Promise<AddMemberState> {
  const me = await requireStaff();
  if (!["owner", "organizer"].includes(me.role)) return { error: "Only an owner or organiser can add people." };
  const name = s(fd, "name");
  const email = s(fd, "email").toLowerCase();
  const role = s(fd, "role");
  if (!name) return { error: "Add a name." };
  if (!["owner", "organizer", "moderator", "brand", "artist", "crew_lead", "crew"].includes(role)) return { error: "Pick a role." };
  const crew = role === "crew" || role === "crew_lead";
  const base = { name, email: email || null, role, org: me.org, brand: role === "brand" ? s(fd, "brand") || null : null, artist: role === "artist" ? s(fd, "artist") || null : null };

  if (crew) {
    const stand = s(fd, "stand_place_id");
    if (!stand) return { error: "Pick the stand this crew member works at." };
    const { data: place } = await db().from("places").select("name").eq("id", stand).maybeSingle();
    const pin = String(randomInt(0, 10000)).padStart(4, "0");
    const standCode = `${(place?.name ?? "STAND").replace(/[^A-Za-z]/g, "").slice(0, 4).toUpperCase() || "STND"}-${randomInt(100, 1000)}`;
    const { error } = await db().from("staff").insert({ ...base, stand_place_id: stand, stand_code: standCode, pin });
    if (error) return { error: error.message };
    revalidatePath("/console/team");
    return { ok: true, name, pin, standCode };
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Add a valid email: this person signs in with it." };
  if (role === "brand" && !base.brand) return { error: "Add the brand this person works for." };
  if (role === "artist" && !base.artist) return { error: "Add the artist name." };
  const created = await db().auth.admin.createUser({ email, password: process.env.DEMO_PASSWORD, email_confirm: true });
  if (created.error || !created.data.user) return { error: created.error?.message ?? "Could not create the sign-in." };
  const { error } = await db().from("staff").insert({ ...base, user_id: created.data.user.id });
  if (error) {
    await db().auth.admin.deleteUser(created.data.user.id);
    return { error: error.message };
  }
  revalidatePath("/console/team");
  return { ok: true, name };
}

export async function changeRole(fd: FormData) {
  const me = await requireStaff(["owner", "organizer"]);
  const id = s(fd, "id");
  const role = s(fd, "role");
  if (id === me.id || !["owner", "organizer", "moderator", "brand", "artist", "crew_lead", "crew"].includes(role)) return;
  const { data: m } = await db().from("staff").select("id, user_id").eq("id", id).maybeSingle();
  if (!m) return;
  const crew = role === "crew" || role === "crew_lead";
  if (crew !== !m.user_id) return; // console roles need a sign-in, crew roles a stand PIN: no switching between the two kinds
  await db().from("staff").update({ role }).eq("id", id);
  revalidatePath("/console/team");
}

const DEMO_LOGINS = ["organizer", "moderator", "brand", "artist"];
const isDemoAccount = (email: string) => {
  const [name, domain] = email.trim().toLowerCase().split("@");
  return domain === "example.com" && DEMO_LOGINS.includes(name);
};

export async function removeMember(fd: FormData) {
  const me = await requireStaff(["owner", "organizer"]);
  const id = s(fd, "id");
  if (id === me.id) return;
  const { data: m } = await db().from("staff").select("id, user_id, email").eq("id", id).maybeSingle();
  if (!m) return;
  // The seeded demo sign-ins stay: removing them would delete their Auth user and break the demo logins.
  let email = (m.email ?? "").toLowerCase();
  if (!email && m.user_id) email = ((await db().auth.admin.getUserById(m.user_id)).data.user?.email ?? "").toLowerCase();
  if (isDemoAccount(email)) redirect("/console/team?blocked=" + encodeURIComponent(id));
  await db().from("staff").delete().eq("id", id);
  if (m.user_id) await db().auth.admin.deleteUser(m.user_id);
  revalidatePath("/console/team");
}

// ---------- Integrations ----------
export async function toggleIntegration(fd: FormData) {
  const staff = await requireStaff();
  const event = await consoleEvent();
  const key = s(fd, "key");
  if (!/^[a-z_]{2,20}$/.test(key)) return;
  const { data: cur } = await db().from("events").select("data").eq("id", event.id).single();
  const data = obj(cur?.data);
  const all = obj(data.integrations);
  const was = obj(all[key]).on === true;
  await db().from("events").update({ data: { ...data, integrations: { ...all, [key]: { on: !was, synced_at: new Date().toISOString(), by: staff.name } } } }).eq("id", event.id);
  revalidatePath("/console/integrations");
}
