"use server";

import { revalidatePath } from "next/cache";
import { requireFan } from "@/lib/session";
import { db } from "@/lib/supabase/admin";

/** Inbox: mark every message of this fan (and the ones sent to everyone) as read. */
export async function markAllRead(): Promise<void> {
  const fan = await requireFan();
  const { data } = await db().from("inbox").select("id").or(`fan_id.eq.${fan.id},fan_id.is.null`);
  const rows = (data ?? []).map((i) => ({ fan_id: fan.id, inbox_id: i.id }));
  if (rows.length) await db().from("inbox_reads").upsert(rows, { onConflict: "fan_id,inbox_id", ignoreDuplicates: true });
  revalidatePath("/inbox");
  revalidatePath("/today");
}

/** Schedule: save or unsave a set. Only the key fans.settings.saved_sets is written; the rest of the json is kept. */
export async function toggleSavedSet(formData: FormData): Promise<void> {
  const fan = await requireFan();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const { data: show } = await db().from("schedule").select("id").eq("id", id).maybeSingle();
  if (!show) return;
  const { data: row } = await db().from("fans").select("settings").eq("id", fan.id).maybeSingle();
  const cur = row?.settings && typeof row.settings === "object" && !Array.isArray(row.settings) ? (row.settings as Record<string, unknown>) : {};
  const list = Array.isArray(cur.saved_sets) ? cur.saved_sets.filter((x): x is string => typeof x === "string") : [];
  const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
  await db().from("fans").update({ settings: { ...cur, saved_sets: next } as never }).eq("id", fan.id);
  revalidatePath("/schedule");
}
