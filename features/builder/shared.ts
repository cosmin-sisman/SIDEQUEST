// Quest builder: the proof library and the rules both the wizard screens and the server actions use.

export const FORMS = ["daily", "weekly", "chain", "collection", "season", "team"] as const;

export const PROOF_GROUPS: { group: string; items: { type: string; name: string; text: string }[] }[] = [
  {
    group: "Be there",
    items: [
      { type: "qr_scan", name: "Scan a code", text: "The fan scans a printed QR code at the place." },
      { type: "gps_geofence", name: "Stay in a zone", text: "The phone has to be inside the radius of the place." },
      { type: "nfc_tap", name: "Tap a post", text: "The fan taps an NFC post with the phone." },
      { type: "crew_scan", name: "Crew scan", text: "Stand crew confirm the fan with their stand code." },
      { type: "ticket_scan", name: "Ticket", text: "The fan shows a valid event ticket." },
    ],
  },
  {
    group: "Show it",
    items: [
      { type: "photo_ai", name: "Photo check", text: "A photo, checked automatically against your brief." },
      { type: "video_ai", name: "Video check", text: "A short clip, checked automatically against your brief." },
      { type: "ugc_post", name: "Public post", text: "A public post with your hashtag, checked by a moderator." },
      { type: "audio_match", name: "Audio match", text: "The phone listens for the track that is playing." },
    ],
  },
  {
    group: "Know it",
    items: [
      { type: "timed_quiz", name: "Timed quiz", text: "Questions against the clock." },
      { type: "photo_clue", name: "Photo clue", text: "A picture hint leads to a place or a code." },
      { type: "hidden_code", name: "Hidden code", text: "A word or code the fan has to find and type." },
    ],
  },
  {
    group: "Right now",
    items: [
      { type: "live_moment", name: "Live moment", text: "Only counts while a live moment is open." },
      { type: "limited_drop", name: "Limited drop", text: "First come, first served, up to a capacity." },
      { type: "adaptive_ai", name: "Picked for the fan", text: "The fan picks one of the options you offer." },
    ],
  },
  {
    group: "Together",
    items: [
      { type: "team", name: "Team", text: "A group of fans completes it together." },
      { type: "meet_someone", name: "Meet someone", text: "Two fans swap invite codes in person." },
      { type: "friend_challenge", name: "Friend challenge", text: "The fan challenges someone on their friends list." },
    ],
  },
  {
    group: "Over time",
    items: [
      { type: "listening", name: "Listening", text: "Listening time counted with the fan's consent." },
      { type: "movement", name: "Movement", text: "Steps counted by the activity tracker." },
      { type: "partner_payment", name: "Partner payment", text: "A purchase at a partner, confirmed by reference." },
      { type: "streak", name: "Streak", text: "Come back several days in a row." },
    ],
  },
];
export const PROOF_NAME: Record<string, string> = Object.fromEntries(PROOF_GROUPS.flatMap((g) => g.items.map((i) => [i.type, i.name])));

export type CfgField = { key: string; label: string; kind: "text" | "number" | "area"; required?: boolean; hint?: string; step?: string };

/** Config fields per proof type (saved to quest_steps.config; the engine reads these keys). */
export function configFields(type: string): CfgField[] {
  switch (type) {
    case "qr_scan":
    case "hidden_code":
    case "nfc_tap":
    case "photo_clue":
      return [{ key: "code", label: "Code the fan has to scan or type", kind: "text", required: true }];
    case "crew_scan":
      return [{ key: "code", label: "Extra code (optional, stand codes always work)", kind: "text" }];
    case "photo_ai":
    case "video_ai":
      return [
        { key: "prompt", label: "What the fan has to show", kind: "area", required: true },
        { key: "pass", label: "Pass at score (0 to 1)", kind: "number", step: "0.01" },
        { key: "review", label: "Send to review from score (0 to 1)", kind: "number", step: "0.01" },
      ];
    case "timed_quiz":
      return [
        { key: "questions", label: "Questions", kind: "area", required: true, hint: "One per line: Question | option | option | option | number of the right option" },
        { key: "seconds", label: "Seconds for the whole quiz", kind: "number" },
        { key: "pass", label: "Right answers needed", kind: "number" },
      ];
    case "limited_drop":
      return [{ key: "capacity", label: "How many fans can claim it", kind: "number", required: true }];
    case "listening":
      return [{ key: "seconds", label: "Seconds of listening", kind: "number", required: true }];
    case "movement":
      return [{ key: "steps", label: "Steps to walk", kind: "number", required: true }];
    case "streak":
      return [{ key: "days", label: "Days in a row", kind: "number", required: true }];
    case "team":
      return [{ key: "size", label: "Team size", kind: "number", required: true }];
    case "ugc_post":
      return [{ key: "hashtag", label: "Hashtag the post has to carry", kind: "text", required: true }];
    case "audio_match":
      return [{ key: "track", label: "Track to recognise", kind: "text", required: true }];
    case "adaptive_ai":
      return [{ key: "options", label: "Options the fan picks from", kind: "area", required: true, hint: "One per line: Title | short description" }];
    default:
      return [];
  }
}

export function parseQuestions(text: string) {
  return text
    .split("\n")
    .map((l) => l.split("|").map((p) => p.trim()).filter(Boolean))
    .filter((p) => p.length >= 4)
    .map((p) => {
      const n = Number(p[p.length - 1]);
      const options = p.slice(1, -1);
      return { q: p[0], options, answer: Math.min(options.length - 1, Math.max(0, (Number.isFinite(n) ? n : 1) - 1)) };
    });
}
export const questionsText = (qs: unknown) =>
  Array.isArray(qs) ? qs.map((q: any) => [q?.q, ...(Array.isArray(q?.options) ? q.options : []), Number(q?.answer ?? 0) + 1].join(" | ")).join("\n") : "";

/** adaptive_ai options: one per line, "Title | short description". Stored as [{ id, title, summary }]. */
export function parseOptions(text: string) {
  return text
    .split("\n")
    .map((l) => l.split("|").map((p) => p.trim()))
    .filter((p) => p[0])
    .map((p) => ({ id: p[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "option", title: p[0], summary: p[1] ?? "" }));
}
export const optionsText = (v: unknown) =>
  Array.isArray(v) ? v.map((o: any) => (o && typeof o === "object" ? [o.title ?? o.id ?? "", o.summary ?? ""].filter(Boolean).join(" | ") : String(o))).join("\n") : "";

/** Value of a config field as the form shows it. */
export function fieldValue(cfg: Record<string, any>, f: CfgField): string {
  const v = cfg[f.key];
  if (f.key === "questions") return questionsText(v);
  if (f.key === "options") return optionsText(v);
  return v === undefined || v === null ? "" : String(v);
}

const has = (cfg: Record<string, any>, f: CfgField) => {
  const v = cfg[f.key];
  if (Array.isArray(v)) return v.length > 0;
  return v !== undefined && v !== null && String(v).trim() !== "";
};

/** What stops a quest from going live. Empty list = ready. */
export function problems(quest: { title: string; form: string }, steps: { title: string; proof_type: string; config: unknown; idx: number }[]): string[] {
  const out: string[] = [];
  if (!quest.title.trim()) out.push("The quest needs a title.");
  if (steps.length === 0) out.push("Add at least one step.");
  steps.forEach((s, i) => {
    const n = `Step ${i + 1} (${s.title || "untitled"})`;
    if (!s.proof_type || !PROOF_NAME[s.proof_type]) return void out.push(`${n} has no proof type.`);
    const cfg = s.config && typeof s.config === "object" && !Array.isArray(s.config) ? (s.config as Record<string, any>) : {};
    for (const f of configFields(s.proof_type)) if (f.required && !has(cfg, f)) out.push(`${n}: ${PROOF_NAME[s.proof_type]} needs "${f.label.toLowerCase()}".`);
  });
  return out;
}

export const wiz = (path: "" | "steps" | "proofs" | "rewards" | "rules" | "review", id?: string | null, extra = "") =>
  `/console/quests/new${path ? `/${path}` : ""}${id ? `?id=${encodeURIComponent(id)}${extra}` : ""}`;
