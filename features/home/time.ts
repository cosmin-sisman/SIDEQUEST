// Small date helpers for the fan home screens (event time zone).
export const TZ = "Europe/Bucharest";

const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: TZ, ...o });

/** 21:30 */
export const hm = (iso: string | null | undefined) => (iso ? f({ hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(iso)) : "");
/** YYYY-MM-DD in the event time zone */
export const dayKey = (iso: string | Date) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(iso));
/** Sat 10 */
export const dayLabel = (iso: string | Date) => `${f({ weekday: "short" }).format(new Date(iso))} ${f({ day: "numeric" }).format(new Date(iso))}`;
export const weekday = (iso: string | Date) => f({ weekday: "long" }).format(new Date(iso));
/** 9 May */
export const dateLabel = (iso: string | null | undefined) => (iso ? f({ day: "numeric", month: "long" }).format(new Date(iso)) : "");

export function ago(iso: string): string {
  const min = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (min < 1) return "now";
  if (min < 60) return `${min} min ago`;
  if (min < 60 * 24) return `${Math.floor(min / 60)} h ago`;
  if (min < 60 * 48) return "yesterday";
  if (min < 60 * 24 * 7) return weekday(iso);
  return dateLabel(iso);
}

/** "5 days", "3 h 12 min", "12 min" until a moment (empty when it passed). */
export function until(iso: string | null | undefined): string {
  if (!iso) return "";
  const min = Math.floor((new Date(iso).getTime() - Date.now()) / 60000);
  if (min <= 0) return "";
  if (min >= 60 * 48) return `${Math.floor(min / 1440)} days`;
  if (min >= 60) return `${Math.floor(min / 60)} h ${min % 60} min`;
  return `${min} min`;
}

/** Time left until midnight in the event time zone (daily quests reset). */
export function untilMidnight(): string {
  const [h, m] = hm(new Date().toISOString()).split(":").map(Number);
  const left = 24 * 60 - (h * 60 + m);
  return `${Math.floor(left / 60)} h ${left % 60} min`;
}
