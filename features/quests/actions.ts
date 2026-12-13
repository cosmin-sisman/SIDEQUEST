"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { obj } from "@/lib/types";
import { questHref } from "@/lib/routes";
import { db } from "@/lib/supabase/admin";
import { requireFan } from "@/lib/session";
import { submitStep } from "@/features/proofs/actions";

/** Team quest: the fan picks friends; the engine checks the team size and settles the step. */
export async function formTeam(formData: FormData): Promise<void> {
  const fan = await requireFan();
  const stepId = String(formData.get("stepId") ?? "");
  if (!stepId) redirect("/quests");
  const picked = [...new Set(formData.getAll("members").map(String).filter(Boolean))];
  // Only real friends of this fan can be on the team.
  const { data: links } = picked.length
    ? await db().from("friendships").select("friend_id").eq("fan_id", fan.id).in("friend_id", picked)
    : { data: [] as { friend_id: string }[] };
  const members = (links ?? []).map((l) => l.friend_id);
  await submitStep(stepId, { members });
}

/** Streak milestone: the engine checks fan.streak against the step's days. */
export async function claimStreak(formData: FormData): Promise<void> {
  await requireFan();
  const stepId = String(formData.get("stepId") ?? "");
  if (!stepId) redirect("/streak");
  await submitStep(stepId, {});
}

/** Save for later: a real toggle kept in fans.settings.saved_quests (other keys of settings stay as they are). */
export async function toggleSaved(formData: FormData): Promise<void> {
  const fan = await requireFan();
  const questId = String(formData.get("questId") ?? "");
  if (!questId) redirect("/quests");
  const { data: quest } = await db().from("quests").select("id, form").eq("id", questId).maybeSingle();
  if (!quest) redirect("/quests");
  const { data: row } = await db().from("fans").select("settings").eq("id", fan.id).maybeSingle();
  const settings = obj(row?.settings);
  const list: string[] = (Array.isArray(settings.saved_quests) ? settings.saved_quests : []).map(String);
  const next = list.includes(questId) ? list.filter((x) => x !== questId) : [...list, questId];
  await db().from("fans").update({ settings: { ...settings, saved_quests: next } }).eq("id", fan.id);
  revalidatePath(questHref(quest).split("?")[0]);
  redirect(questHref(quest));
}
