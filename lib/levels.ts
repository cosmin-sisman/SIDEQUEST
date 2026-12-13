export const LEVELS = [
  { name: "Bronze", min: 0, colour: "#ff5b3a" },
  { name: "Silver", min: 1000, colour: "#a9a3c9" },
  { name: "Gold", min: 3000, colour: "#ffc83a" },
  { name: "Platinum", min: 7000, colour: "#4cd3ff" },
] as const;

/** Level by total XP: Bronze 0, Silver 1,000, Gold 3,000, Platinum 7,000. */
export function levelFor(xp: number) {
  let i = 0;
  LEVELS.forEach((l, k) => {
    if (xp >= l.min) i = k;
  });
  const cur = LEVELS[i];
  const next = LEVELS[i + 1] ?? null;
  const span = next ? next.min - cur.min : 1;
  return {
    index: i,
    name: cur.name,
    colour: cur.colour,
    min: cur.min,
    next: next?.name ?? null,
    nextMin: next?.min ?? null,
    toNext: next ? Math.max(0, next.min - xp) : 0,
    progress: next ? Math.min(1, (xp - cur.min) / span) : 1,
  };
}

/** 2180 -> "2,180" */
export const fmt = (n: number | null | undefined) => (n ?? 0).toLocaleString("en-US");
export const initials = (first?: string | null, last?: string | null) =>
  ((first?.[0] ?? "") + (last?.[0] ?? "")).toUpperCase() || "?";
