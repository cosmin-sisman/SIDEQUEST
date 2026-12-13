import "server-only";
import { notFound, redirect } from "next/navigation";
import { db } from "@/lib/supabase/admin";
import { consoleEvent, requireStaff } from "@/lib/session";
import type { Quest, Step } from "@/lib/types";
import { problems } from "./shared";

export const BUILDER_ROLES = ["owner", "organizer", "moderator", "brand"];

/** Everything the wizard screens need. `needQuest`: steps 2 to 5 send you back to the basics without a draft. */
export async function loadBuilder(sp: { id?: string; step?: string; pick?: string }, needQuest = true) {
  const staff = await requireStaff(BUILDER_ROLES);
  const event = await consoleEvent();
  let quest: Quest | null = null;
  if (sp.id) {
    quest = (await db().from("quests").select("*").eq("id", sp.id).maybeSingle()).data;
    if (!quest) notFound();
    if (staff.role === "brand" && quest.brand !== staff.brand) notFound();
  }
  if (!quest && needQuest) redirect("/console/quests/new");
  const [{ data: steps }, { data: places }, { data: rewards }, { data: others }] = await Promise.all([
    quest ? db().from("quest_steps").select("*").eq("quest_id", quest.id).order("idx") : Promise.resolve({ data: [] as Step[] }),
    db().from("places").select("id, name, kind").eq("event_id", event.id).order("name"),
    db().from("rewards").select("id, name, kind, brand, stock, stock_total, hold_minutes, fallback_points, pickup_place_id, status").eq("event_id", event.id).order("name"),
    db().from("quests").select("img, brand").eq("event_id", event.id),
  ]);
  const list = steps ?? [];
  const images = [...new Set((others ?? []).map((q) => q.img).filter((x): x is string => !!x))];
  const brands = [...new Set((others ?? []).map((q) => q.brand).filter((x): x is string => !!x))];
  const current = sp.step ? list.find((s) => s.id === sp.step) ?? null : null;
  return {
    staff,
    event,
    quest,
    steps: list,
    step: current,
    fresh: sp.pick === "1" && !!current,
    places: places ?? [],
    rewards: rewards ?? [],
    images,
    brands,
    problems: quest ? problems(quest, list) : [],
    isBrand: staff.role === "brand",
  };
}
export type BuilderData = Awaited<ReturnType<typeof loadBuilder>>;
