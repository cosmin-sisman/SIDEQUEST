"use server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/supabase/admin";
import { getFan, requireFan } from "@/lib/session";

export type FormState = { error?: string; ok?: string };

/** A fan on hold answers the open flag: saved in flags.fan_reply for the moderators. */
export async function replyToFlag(_prev: FormState, form: FormData): Promise<FormState> {
  const fan = await requireFan({ onboarding: true });
  const id = String(form.get("flag") ?? "");
  const reply = String(form.get("reply") ?? "").trim().slice(0, 600);
  if (!reply) return { error: "Write a few words first." };
  const { data, error } = await db().from("flags").update({ fan_reply: reply }).eq("id", id).eq("fan_id", fan.id).eq("status", "open").select("id");
  if (error || !data?.length) return { error: "Could not save the reply. Try again." };
  revalidatePath("/states/hold");
  return { ok: "Sent. A person on the team reads it with the flag." };
}

/** Feedback form: rating 1-5 and a message, stored in public.feedback (fan_id when signed in). */
export async function sendFeedback(_prev: FormState, form: FormData): Promise<FormState> {
  const fan = await getFan();
  const rating = Number(form.get("rating") ?? 0);
  const message = String(form.get("message") ?? "").trim().slice(0, 1000);
  const page = String(form.get("page") ?? "").slice(0, 200) || null;
  if (!(rating >= 1 && rating <= 5)) return { error: "Pick a rating from 1 to 5." };
  if (!message) return { error: "Add a short message." };
  // `feedback` is newer than lib/database.types.ts, so the client is not typed for it yet.
  const { error } = await (db() as any).from("feedback").insert({ fan_id: fan?.id ?? null, rating, message, page });
  if (error) return { error: "Could not send it. Try again." };
  return { ok: "Your feedback is with the team." };
}
