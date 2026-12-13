import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authClient } from "@/lib/supabase/server";
import { db } from "@/lib/supabase/admin";
import type { EventRow, Fan, Staff } from "@/lib/types";

export const DEMO = process.env.DEMO_HINTS === "1";
export const CREW_COOKIE = "sq_crew";
export const EVENT_COOKIE = "sq_event";

/** Supabase Auth user of this request (fans and console staff sign in with Supabase Auth). */
export const getUser = cache(async () => {
  const sb = await authClient();
  const { data } = await sb.auth.getUser();
  return data.user ?? null;
});

export const getFan = cache(async (): Promise<Fan | null> => {
  const user = await getUser();
  if (!user) return null;
  const { data } = await db().from("fans").select("*").eq("id", user.id).maybeSingle();
  return data;
});

/** Signed-in fan, or redirect. `onboarding: true` on the onboarding screens (no redirect to /setup). */
export async function requireFan(opts: { onboarding?: boolean } = {}): Promise<Fan> {
  const user = await getUser();
  if (!user) redirect("/welcome");
  let fan = await getFan();
  if (!fan) {
    const { data } = await db().from("fans").upsert({ id: user.id }, { onConflict: "id" }).select("*").single();
    if (!data) redirect("/welcome");
    fan = data;
  }
  if (fan.status === "hold" && !opts.onboarding) redirect("/states/hold");
  if (!fan.onboarded && !opts.onboarding) redirect("/setup");
  return fan;
}

/** Console / brand / artist staff member (Supabase Auth email + password, row in `staff`). */
export const getStaff = cache(async (): Promise<Staff | null> => {
  const user = await getUser();
  if (!user) return null;
  const { data } = await db().from("staff").select("*").eq("user_id", user.id).maybeSingle();
  return data;
});

const HOME: Record<string, string> = { brand: "/brand", artist: "/artist", crew: "/crew", crew_lead: "/crew" };
export const staffHome = (role: string) => HOME[role] ?? "/console";
export const CONSOLE_ROLES = ["owner", "organizer", "moderator"];
export const BRAND_ROLES = ["brand", "owner", "organizer"];
export const ARTIST_ROLES = ["artist", "owner", "organizer"];

export async function requireStaff(roles: string[] = CONSOLE_ROLES): Promise<Staff> {
  const staff = await getStaff();
  if (!staff) redirect("/console/sign-in");
  if (!roles.includes(staff.role)) redirect(staffHome(staff.role));
  return staff;
}

/** Stand crew: signed in with stand code + PIN, kept in an httpOnly cookie holding the staff id. */
export const getCrew = cache(async (): Promise<Staff | null> => {
  const id = (await cookies()).get(CREW_COOKIE)?.value;
  if (!id) return null;
  const { data } = await db().from("staff").select("*").eq("id", id).in("role", ["crew", "crew_lead"]).maybeSingle();
  return data;
});

export async function requireCrew(): Promise<Staff> {
  const crew = await getCrew();
  if (!crew) redirect("/crew");
  return crew;
}

/** The event fans are playing: the live one (or the first one if none is live). */
export const currentEvent = cache(async (): Promise<EventRow> => {
  const live = await db().from("events").select("*").eq("status", "live").order("starts_at").limit(1).maybeSingle();
  if (live.data) return live.data;
  const any = await db().from("events").select("*").order("starts_at").limit(1).maybeSingle();
  if (!any.data) throw new Error("No event in the database. Run `npm run seed`.");
  return any.data;
});

/** The event the console is looking at: the one picked on /console/events (cookie), else the live one. */
export const consoleEvent = cache(async (): Promise<EventRow> => {
  const id = (await cookies()).get(EVENT_COOKIE)?.value;
  if (id) {
    const { data } = await db().from("events").select("*").eq("id", id).maybeSingle();
    if (data) return data;
  }
  return currentEvent();
});
