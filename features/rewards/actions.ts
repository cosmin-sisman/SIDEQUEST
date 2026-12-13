"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/supabase/admin";
import { requireFan } from "@/lib/session";

export type RedeemState = { error?: string; short?: number } | null;

/** Shop: pay with points, hold one unit, land on the ticket. Points come back if the stock ran out meanwhile. */
export async function redeemReward(_prev: RedeemState, form: FormData): Promise<RedeemState> {
  const fan = await requireFan();
  const id = String(form.get("reward") ?? "");
  const { data: reward } = await db().from("rewards").select("*").eq("id", id).in("kind", ["shop", "perk"]).maybeSingle();
  if (!reward) return { error: "This item is no longer in the shop." };
  if (reward.status !== "live") return { error: "This item is not available right now." };
  if (reward.stock != null && reward.stock - reward.held <= 0) return { error: "Sold out. The last one was just taken." };
  const cost = reward.cost_points ?? 0;
  const { data: me } = await db().from("fans").select("points").eq("id", fan.id).maybeSingle();
  if ((me?.points ?? 0) < cost) return { error: "Not enough points yet.", short: cost - (me?.points ?? 0) };

  const { data: paid, error } = await db().rpc("spend_points", { p_fan: fan.id, p_cost: cost, p_reason: `Shop: ${reward.name}`, p_ref: reward.id });
  if (error || !paid) return { error: "Not enough points yet.", short: Math.max(0, cost - (me?.points ?? 0)) };

  const { data: ticket } = await db().rpc("issue_ticket", { p_fan: fan.id, p_reward: reward.id, p_source: "shop" });
  const t = ticket as { id?: string } | null;
  if (!t?.id) {
    await db().rpc("award", { p_fan: fan.id, p_xp: 0, p_points: cost, p_reason: `Refund: ${reward.name}`, p_ref: reward.id });
    revalidatePath("/shop");
    return { error: "Sold out. Your points are back in your balance." };
  }
  revalidatePath("/rewards");
  revalidatePath("/shop");
  redirect(`/rewards/ticket?id=${t.id}`);
}
