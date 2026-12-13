// Static configuration of the onboarding / account screens (labels and option lists, not content).
export const COLOURS = ["#d4ff3a", "#4cd3ff", "#ffc83a", "#ff5b3a", "#8c6bff"] as const;

export const TASTES = [
  { key: "Coffee", img: "e9575a3c5d443b1db0065f1e03603cd6.jpg", alt: "A flat white handed over the counter of a neighbourhood cafe" },
  { key: "Street art", img: "d46991bacc99889529115c308c554aa2.jpg", alt: "A colourful mural on the corner of an old apartment block" },
  { key: "Live music", img: "6bb9691d570bf979febfff993d731286.jpg", alt: "A small festival stage at sunset" },
  { key: "New artists", img: "e01756abdc9db142b2eb2148fd27e6a7.jpg", alt: "An artist with a guitar on a small stage" },
  { key: "Food and drinks", img: "b82bf6932c9405188e46d604117de882.jpg", alt: "A tray of street food passed over a counter" },
  { key: "Parties", img: "5c18b59d7037565d226a890512a7f3ce.jpg", alt: "Friends dancing in the crowd" },
  { key: "Running", img: "0a249733c62124dc2cb38eea6ecbf6ef.jpg", alt: "Two runners on a lakeside path at sunrise" },
  { key: "Markets", img: "3b1a27174a2569dfe126f11d11e296b3.jpg", alt: "A winter night market with string lights and snow" },
] as const;

/** Keys stored in fans.connections (simulated connection: { connected, connected_at }). */
export const CONNECTIONS = ["music", "activity", "tickets", "payments", "social", "calendar", "wallet"] as const;
/** Keys stored in fans.permissions (boolean). */
export const PERMISSIONS = ["location", "camera", "notifications"] as const;

export const PENDING_COOKIE = "sq_pending";
export const DELETE_WORD = "DELETE";
export const DELETE_DAYS = 30;

export type FormState = { error?: string; unknown?: boolean; ok?: string } | null;

/** fans.connections[key] -> connected? */
export function isConnected(connections: unknown, key: string): boolean {
  const c = connections && typeof connections === "object" ? (connections as Record<string, any>)[key] : null;
  return !!(c && (c === true || c.connected));
}
export function countConnected(connections: unknown): number {
  const c = connections && typeof connections === "object" && !Array.isArray(connections) ? (connections as Record<string, any>) : {};
  return Object.keys(c).filter((k) => isConnected(c, k)).length;
}
/** Read fans.settings["group"]["key"] with a default. */
export function setting<T>(settings: unknown, path: string, fallback: T): T {
  let cur: any = settings;
  for (const part of path.split(".")) {
    if (!cur || typeof cur !== "object") return fallback;
    cur = cur[part];
  }
  return cur === undefined || cur === null ? fallback : (cur as T);
}
