import type { Database, Json } from "@/lib/database.types";

type T = Database["public"]["Tables"];
export type Row<K extends keyof T> = T[K]["Row"];
export type Insert<K extends keyof T> = T[K]["Insert"];
export type Fan = Row<"fans">;
export type EventRow = Row<"events">;
export type Place = Row<"places">;
export type Reward = Row<"rewards">;
export type Quest = Row<"quests">;
export type Step = Row<"quest_steps">;
export type Completion = Row<"completions">;
export type Ticket = Row<"tickets">;
export type Staff = Row<"staff">;
export type Badge = Row<"badges">;
export type FeedItem = Row<"feed">;
export type LiveMoment = Row<"live_moments">;
export type ScheduleItem = Row<"schedule">;
export type Flag = Row<"flags">;
export type { Json };

/** Read a jsonb column as a plain object. */
export function obj(v: Json | null | undefined): Record<string, any> {
  return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, any>) : {};
}
