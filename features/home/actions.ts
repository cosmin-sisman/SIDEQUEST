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
