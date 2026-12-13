"use server";
import { redirect } from "next/navigation";
import { requireFan } from "@/lib/session";
import { db } from "@/lib/supabase/admin";
import { outcomeHref } from "@/lib/routes";
import { checkStep } from "@/features/proofs/actions";

/** Friend challenge: check the step, and when it passed tell the friend in their inbox, then go to the outcome. */
export async function challengeFriend(stepId: string, friendId: string): Promise<never> {
  const fan = await requireFan();
  const outcome = await checkStep(stepId, { friend_id: friendId });
  if (outcome.status === "passed") {
    const { data: step } = await db().from("quest_steps").select("title").eq("id", stepId).maybeSingle();
    await db()
      .from("inbox")
      .insert({ fan_id: friendId, title: `${fan.first_name ?? "A friend"} challenged you`, body: step?.title ? `${step.title}. Open it and take the challenge too.` : "Open it and take the challenge too.", href: "/proof/friend" });
  }
  redirect(outcomeHref(outcome));
}
