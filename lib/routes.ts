// One place that knows which screen shows which quest form / proof type.
export const PROOF_SLUG: Record<string, string> = {
  qr_scan: "qr", hidden_code: "code", gps_geofence: "gps", nfc_tap: "nfc", crew_scan: "crew", ticket_scan: "ticket",
  photo_ai: "photo", video_ai: "video", ugc_post: "post", audio_match: "audio", timed_quiz: "quiz", photo_clue: "clue",
  live_moment: "live", limited_drop: "drop", adaptive_ai: "adaptive", meet_someone: "meet", friend_challenge: "friend",
  listening: "listen", movement: "move", partner_payment: "pay",
};
export const SLUG_PROOF: Record<string, string> = Object.fromEntries(Object.entries(PROOF_SLUG).map(([k, v]) => [v, k]));

/** Screen of a quest, by its form. */
export function questHref(q: { id: string; form: string }): string {
  if (q.form === "season") return "/season";
  return `/quests/${q.form}?id=${encodeURIComponent(q.id)}`;
}

/** Proof screen of a step, by its proof type. */
export function stepHref(s: { id: string; proof_type: string; quest_id?: string }): string {
  if (s.proof_type === "streak") return "/streak";
  if (s.proof_type === "team") return `/quests/team?id=${encodeURIComponent(s.quest_id ?? "")}`;
  return `/proof/${PROOF_SLUG[s.proof_type] ?? "code"}?step=${encodeURIComponent(s.id)}`;
}

export const outcomeHref = (o: { status: string; completionId?: string; stepId: string; reason?: string }) =>
  o.status === "passed"
    ? `/outcome/success?c=${o.completionId}`
    : o.status === "review"
      ? `/outcome/review?c=${o.completionId}`
      : `/outcome/failed?step=${encodeURIComponent(o.stepId)}&reason=${encodeURIComponent(o.reason ?? "not_verified")}`;
