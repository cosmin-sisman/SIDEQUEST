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
