"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/supabase/admin";
import { authClient } from "@/lib/supabase/server";
import { requireFan } from "@/lib/session";
import { obj } from "@/lib/types";
import { COLOURS, CONNECTIONS, DELETE_DAYS, DELETE_WORD, PENDING_COOKIE, PERMISSIONS, TASTES, type FormState } from "./config";

type Pending = { email: string; mode: "signup" | "login"; invite?: string; code?: string; len?: number };

const cleanEmail = (v: FormDataEntryValue | null) => String(v ?? "").trim().toLowerCase();
const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) && e.length <= 254;
const text = (v: FormDataEntryValue | null, max = 60) => String(v ?? "").trim().slice(0, max);

async function readPending(): Promise<Pending | null> {
  const raw = (await cookies()).get(PENDING_COOKIE)?.value;
  if (!raw) return null;
  try {
    const p = JSON.parse(raw);
    return p && typeof p.email === "string" ? (p as Pending) : null;
  } catch {
    return null;
  }
}

/** Creates a fresh one-time code for the email (no mail server in the demo) and remembers it for /verify. */
async function issueCode(p: Pending): Promise<boolean> {
  const link = await db().auth.admin.generateLink({ type: "magiclink", email: p.email });
  const otp = link.data?.properties?.email_otp;
  if (!otp) return false;
  const payload: Pending = { email: p.email, mode: p.mode, len: otp.length, ...(p.invite ? { invite: p.invite } : {}) };
  if (process.env.DEMO_HINTS === "1") payload.code = otp;
  (await cookies()).set(PENDING_COOKIE, JSON.stringify(payload), { httpOnly: true, sameSite: "lax", path: "/", maxAge: 600 });
  return true;
}

async function userExists(email: string): Promise<boolean> {
  for (let page = 1; page <= 10; page++) {
    const { data, error } = await db().auth.admin.listUsers({ page, perPage: 200 });
    if (error || !data) return false;
    if (data.users.some((u) => u.email?.toLowerCase() === email)) return true;
    if (data.users.length < 200) return false;
  }
  return false;
}

export async function startSignup(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = cleanEmail(fd.get("email"));
  if (!validEmail(email)) return { error: "Enter a valid email address." };
  if (fd.get("age") !== "1" || fd.get("terms") !== "1") return { error: "Confirm your age and accept the terms to continue." };
  const invite = text(fd.get("invite"), 24).toUpperCase() || undefined;
  const created = await db().auth.admin.createUser({ email, email_confirm: true });
  if (created.error && !/already|exist|registered/i.test(created.error.message)) {
    return { error: "We could not create the account. Try again in a moment." };
  }
  if (!(await issueCode({ email, mode: "signup", invite }))) return { error: "We could not send a code. Try again in a moment." };
  redirect("/verify");
}

export async function startLogin(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = cleanEmail(fd.get("email"));
  if (!validEmail(email)) return { error: "Enter a valid email address." };
  if (!(await userExists(email))) return { error: "No account uses this email yet.", unknown: true };
  if (!(await issueCode({ email, mode: "login" }))) return { error: "We could not send a code. Try again in a moment." };
  redirect("/verify");
}

export async function resendCode(_prev: FormState, _fd: FormData): Promise<FormState> {
  const p = await readPending();
  if (!p) redirect("/login");
  if (!(await issueCode(p))) return { error: "We could not send a new code. Try again in a moment." };
  revalidatePath("/verify");
  return { ok: "A new code is on its way." };
}

export async function verifyCode(_prev: FormState, fd: FormData): Promise<FormState> {
  const p = await readPending();
  if (!p) return { error: "This code has expired. Ask for a new one." };
  const token = String(fd.get("code") ?? "").replace(/\D/g, "");
  const len = p.len ?? 6;
  if (token.length !== len) return { error: `Enter the ${len}-digit code.` };
  const sb = await authClient();
  const { data, error } = await sb.auth.verifyOtp({ email: p.email, token, type: "email" });
  if (error || !data.user) return { error: "That code is not right, or it has expired." };
  const id = data.user.id;

  let { data: fan } = await db().from("fans").select("*").eq("id", id).maybeSingle();
  if (!fan) {
    const made = await db().from("fans").upsert({ id }, { onConflict: "id" }).select("*").single();
    fan = made.data;
  }
  if (!fan) return { error: "We could not open your account. Try again." };

  // Signing in again inside the 30 day window restores an account that was scheduled for deletion.
  if (fan.status === "deleting") {
    await db().from("fans").update({ status: "active", delete_after: null }).eq("id", id);
  }
  if (p.invite && !fan.invited_by) {
    const { data: host } = await db().from("fans").select("id").eq("invite_code", p.invite).maybeSingle();
    if (host && host.id !== id) {
      await db().from("fans").update({ invited_by: host.id }).eq("id", id);
      await db().from("friendships").upsert(
        [{ fan_id: id, friend_id: host.id }, { fan_id: host.id, friend_id: id }],
        { onConflict: "fan_id,friend_id", ignoreDuplicates: true },
      );
    }
  }
  (await cookies()).delete(PENDING_COOKIE);
  revalidatePath("/", "layout");
  redirect(fan.onboarded ? "/today" : "/setup");
}

function profileFields(fd: FormData) {
  const colour = String(fd.get("colour") ?? "");
  return {
    first_name: text(fd.get("first_name"), 40),
    last_name: fd.has("last_name") ? text(fd.get("last_name"), 40) || null : undefined,
    city: fd.has("city") ? text(fd.get("city"), 60) || null : undefined,
    colour: (COLOURS as readonly string[]).includes(colour) ? colour : undefined,
  };
}

function tooYoung(birthday: string): boolean {
  const d = new Date(birthday);
  if (Number.isNaN(d.getTime())) return false;
  const limit = new Date();
  limit.setFullYear(limit.getFullYear() - 16);
  return d > limit;
}

/** Onboarding step 1. */
export async function saveSetup(_prev: FormState, fd: FormData): Promise<FormState> {
  const fan = await requireFan({ onboarding: true });
  const f = profileFields(fd);
  if (!f.first_name) return { error: "Tell us your first name." };
  const birthday = text(fd.get("birthday"), 10);
  if (birthday && tooYoung(birthday)) return { error: "You need to be 16 or older to play." };
  const settings = { ...obj(fan.settings), ...(birthday ? { birthday } : {}) };
  const { error } = await db().from("fans").update({ ...f, settings }).eq("id", fan.id);
  if (error) return { error: "We could not save that. Try again." };
  revalidatePath("/", "layout");
  redirect("/tastes");
}

/** /settings/profile */
export async function saveProfile(_prev: FormState, fd: FormData): Promise<FormState> {
  const fan = await requireFan();
  const f = profileFields(fd);
  if (!f.first_name) return { error: "Your first name cannot be empty." };
  const settings = obj(fan.settings);
  const birthday = text(fd.get("birthday"), 10);
  if (birthday && tooYoung(birthday)) return { error: "You need to be 16 or older to play." };
  if (fd.has("birthday")) settings.birthday = birthday || null;
  if (fd.has("bio")) settings.bio = text(fd.get("bio"), 160);
  if (fd.has("handle")) settings.handle = text(fd.get("handle"), 30).replace(/^@/, "");
  const { error } = await db().from("fans").update({ ...f, settings }).eq("id", fan.id);
  if (error) return { error: "We could not save that. Try again." };
  revalidatePath("/", "layout");
  redirect("/settings");
}

export async function saveTastes(fd: FormData): Promise<void> {
  const fan = await requireFan({ onboarding: true });
  const known = TASTES.map((t) => t.key as string);
  const tastes = [...new Set(fd.getAll("taste").map(String))].filter((t) => known.includes(t));
  await db().from("fans").update({ tastes }).eq("id", fan.id);
  revalidatePath("/", "layout");
  redirect(fan.onboarded ? "/profile" : "/connect");
}

/** Simulated account link: just the flag and when it was connected. */
export async function toggleConnection(fd: FormData): Promise<void> {
  const fan = await requireFan({ onboarding: true });
  const key = String(fd.get("key") ?? "");
  if (!(CONNECTIONS as readonly string[]).includes(key)) return;
  const connections = obj(fan.connections);
  if (connections[key] && (connections[key] === true || connections[key].connected)) delete connections[key];
  else connections[key] = { connected: true, connected_at: new Date().toISOString() };
  await db().from("fans").update({ connections }).eq("id", fan.id);
  revalidatePath("/", "layout");
}

export async function togglePermission(fd: FormData): Promise<void> {
  const fan = await requireFan({ onboarding: true });
  const key = String(fd.get("key") ?? "");
  if (!(PERMISSIONS as readonly string[]).includes(key)) return;
  const permissions = obj(fan.permissions);
  permissions[key] = fd.has("value") ? fd.get("value") === "1" : !permissions[key];
  await db().from("fans").update({ permissions }).eq("id", fan.id);
  revalidatePath("/", "layout");
}

export async function finishOnboarding(): Promise<void> {
  const fan = await requireFan({ onboarding: true });
  await db().from("fans").update({ onboarded: true }).eq("id", fan.id);
  revalidatePath("/", "layout");
  redirect("/today");
}

/** Any toggle or choice under fans.settings: field `path` like "notifications.push", `value` "1" | "0" | text. */
export async function setSetting(fd: FormData): Promise<void> {
  const fan = await requireFan();
  const path = String(fd.get("path") ?? "");
  if (!/^[a-z_]{1,24}(\.[a-z_0-9]{1,32}){0,2}$/.test(path)) return;
  const raw = String(fd.get("value") ?? "").slice(0, 40);
  const value = raw === "1" ? true : raw === "0" ? false : raw;
  const settings = obj(fan.settings);
  const parts = path.split(".");
  let cur: Record<string, any> = settings;
  parts.slice(0, -1).forEach((part) => {
    if (!cur[part] || typeof cur[part] !== "object") cur[part] = {};
    cur = cur[part];
  });
  cur[parts[parts.length - 1]] = value;
  await db().from("fans").update({ settings }).eq("id", fan.id);
  revalidatePath("/", "layout");
}

/** Schedules the account for deletion in 30 days and signs out. Signing in again restores it. */
export async function deleteAccount(_prev: FormState, fd: FormData): Promise<FormState> {
  const fan = await requireFan();
  if (text(fd.get("confirm"), 20).toUpperCase() !== DELETE_WORD) return { error: `Type ${DELETE_WORD} to confirm.` };
  const delete_after = new Date(Date.now() + DELETE_DAYS * 86_400_000).toISOString();
  const { error } = await db().from("fans").update({ status: "deleting", delete_after }).eq("id", fan.id);
  if (error) return { error: "We could not schedule the deletion. Try again." };
  await (await authClient()).auth.signOut();
  (await cookies()).set("sq_deleted", delete_after, { httpOnly: true, sameSite: "lax", path: "/settings/deleted", maxAge: 3600 });
  revalidatePath("/", "layout");
  redirect(`/settings/deleted`);
}

export async function logout(): Promise<void> {
  await (await authClient()).auth.signOut();
  revalidatePath("/", "layout");
  redirect("/welcome");
}
