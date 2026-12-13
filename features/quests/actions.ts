"use server";
import { redirect } from "next/navigation";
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
