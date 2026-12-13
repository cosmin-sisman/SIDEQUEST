"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/supabase/admin";
import { requireFan } from "@/lib/session";

export type AddState = { error?: string; ok?: string };

/** Add a friend by invite code: both directions in `friendships`. */
export async function addFriend(_prev: AddState, form: FormData): Promise<AddState> {
  const fan = await requireFan();
  const code = String(form.get("code") ?? "").trim();
  if (!code) return { error: "Type the invite code of your friend." };
  const { data: other } = await db().from("fans").select("id, first_name").ilike("invite_code", code.replace(/[%_\\]/g, "")).maybeSingle();
  if (!other) return { error: "No fan has that invite code." };
  if (other.id === fan.id) return { error: "That is your own code." };
  const { error } = await db()
    .from("friendships")
    .upsert(
      [
        { fan_id: fan.id, friend_id: other.id },
        { fan_id: other.id, friend_id: fan.id },
      ],
      { onConflict: "fan_id,friend_id", ignoreDuplicates: true },
    );
  if (error) return { error: "Could not add this friend. Try again." };
  revalidatePath("/friends");
  return { ok: `${other.first_name || "Your friend"} is now in your friends.` };
}

/** Remove a friend: deletes both directions. */
export async function removeFriend(form: FormData) {
  const fan = await requireFan();
  const id = String(form.get("id") ?? "");
  if (id) {
    await db().from("friendships").delete().eq("fan_id", fan.id).eq("friend_id", id);
    await db().from("friendships").delete().eq("fan_id", id).eq("friend_id", fan.id);
  }
  revalidatePath("/friends");
  redirect("/friends");
}

/** Nudge a friend who joined with your code but has no quest yet: one inbox message for that fan. */
export async function nudgeInvite(_prev: AddState, form: FormData): Promise<AddState> {
  const fan = await requireFan();
  const id = String(form.get("id") ?? "");
  const { data: other } = await db().from("fans").select("id, first_name").eq("id", id).eq("invited_by", fan.id).maybeSingle();
  if (!other) return { error: "Not one of your invites." };
  const title = `${fan.first_name || "A friend"} is waiting for your first quest`;
  const since = new Date(Date.now() - 86400000).toISOString();
  const { data: recent } = await db().from("inbox").select("id").eq("fan_id", other.id).eq("title", title).gte("created_at", since).limit(1);
  if (recent?.length) return { ok: "Nudged today" };
  const { error } = await db().from("inbox").insert({ fan_id: other.id, kind: "quest", title, body: "Finish one quest and you both get the invite bonus.", href: "/quests" });
  if (error) return { error: "Could not send. Try again." };
  revalidatePath("/invite");
  return { ok: "Nudged" };
}
