"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/supabase/admin";
import { CREW_COOKIE, requireCrew } from "@/lib/session";
import { obj } from "@/lib/types";

export type SignInState = { error?: string } | null;

/** Stand code + PIN -> httpOnly cookie with the staff id (12 hours). */
export async function crewSignIn(_prev: SignInState, fd: FormData): Promise<SignInState> {
  const code = String(fd.get("stand") ?? "").trim().toLowerCase();
  const pin = fd.getAll("pin").map((v) => String(v).trim()).join("");
  if (!code || !pin) return { error: "Type the stand code and your PIN." };
  const { data } = await db().from("staff").select("id, stand_code, pin").in("role", ["crew", "crew_lead"]).not("stand_code", "is", null);
  const hit = (data ?? []).find((s) => (s.stand_code ?? "").trim().toLowerCase() === code && (s.pin ?? "") === pin);
  if (!hit) return { error: "That stand code and PIN do not match. Check both and try again." };
  (await cookies()).set(CREW_COOKIE, hit.id, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 12 });
  redirect("/crew/scan");
}

export async function crewSignOut() {
  (await cookies()).delete(CREW_COOKIE);
  redirect("/crew");
}

/** ABC-DEF: upper case, no spaces; a scanned link or payload may carry the code inside. */
function normalise(raw: string): string {
  const s = raw.trim().toUpperCase();
  const inside = s.match(/\b[A-Z0-9]{3}-[A-Z0-9]{3,5}\b/);
  if (inside) return inside[0];
  const flat = s.replace(/[^A-Z0-9]/g, "");
  return flat.length === 6 ? `${flat.slice(0, 3)}-${flat.slice(3)}` : s.replace(/\s+/g, "");
}

/** Scan or typed code -> redeem_ticket -> valid / invalid screen. */
export async function redeemCode(fd: FormData) {
  const crew = await requireCrew();
  const code = normalise(String(fd.get("code") ?? ""));
  if (!code) redirect("/crew/scan");
  const { data, error } = await db().rpc("redeem_ticket", { p_code: code, p_by: crew.name, p_stand: crew.stand_code ?? "" });
  const res = (data ?? {}) as { ok?: boolean; reason?: string };
  revalidatePath("/crew/station");
  if (!error && res.ok) redirect(`/crew/valid?code=${encodeURIComponent(code)}`);
  redirect(`/crew/invalid?code=${encodeURIComponent(code)}&reason=${encodeURIComponent(res.reason ?? "unknown")}`);
}

/** Wrong item handed over: put the ticket back on hold and the unit back in stock. */
export async function undoRedeem(fd: FormData) {
  const crew = await requireCrew();
  const code = String(fd.get("code") ?? "");
  const { data: t } = await db().from("tickets").select("*").eq("code", code).eq("status", "redeemed").eq("stand", crew.stand_code ?? "").maybeSingle();
  if (t) {
    const { data: done } = await db().from("tickets").update({ status: "held", redeemed_at: null, redeemed_by: null, stand: null }).eq("id", t.id).eq("status", "redeemed").select("id");
    if (done?.length) {
      const { data: r } = await db().from("rewards").select("stock, held").eq("id", t.reward_id).maybeSingle();
      if (r) await db().from("rewards").update({ stock: (r.stock ?? 0) + 1, held: (r.held ?? 0) + 1 }).eq("id", t.reward_id);
    }
  }
  revalidatePath("/crew/station");
  redirect("/crew/scan");
}

/** How busy the stand is: shown to fans on the map. */
export async function setDensity(fd: FormData) {
  const crew = await requireCrew();
  const density = String(fd.get("density") ?? "");
  if (crew.stand_place_id && ["free", "busy", "full"].includes(density)) {
    await db().from("places").update({ density }).eq("id", crew.stand_place_id);
  }
  revalidatePath("/crew/station");
}

/** Pause the drop / open it again: rewards.status of a reward picked up at this stand. */
export async function toggleDrop(fd: FormData) {
  const crew = await requireCrew();
  const id = String(fd.get("reward") ?? "");
  if (crew.stand_place_id && id) {
    const { data: r } = await db().from("rewards").select("id, status").eq("id", id).eq("pickup_place_id", crew.stand_place_id).maybeSingle();
    if (r && (r.status === "live" || r.status === "paused")) {
      await db().from("rewards").update({ status: r.status === "live" ? "paused" : "live" }).eq("id", r.id);
    }
  }
  revalidatePath("/crew/station");
}

/** Ask for a restock: stamps the request on the reward (rewards.data), where the console and the brand read it. */
export async function askRestock(fd: FormData) {
  const crew = await requireCrew();
  const id = String(fd.get("reward") ?? "");
  if (crew.stand_place_id && id) {
    const { data: r } = await db().from("rewards").select("id, data").eq("id", id).eq("pickup_place_id", crew.stand_place_id).maybeSingle();
    if (r) {
      await db().from("rewards").update({ data: { ...obj(r.data), restock_requested_at: new Date().toISOString(), restock_requested_by: crew.name } }).eq("id", r.id);
    }
  }
  revalidatePath("/crew/station");
}
