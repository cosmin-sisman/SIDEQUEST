import "server-only";
import { db } from "@/lib/supabase/admin";
import { consoleEvent, requireStaff } from "@/lib/session";
import { LEVELS, levelFor } from "@/lib/levels";
import { obj } from "@/lib/types";

async function ctx() {
  const staff = await requireStaff();
  const event = await consoleEvent();
  return { staff, event };
}

const name = (f?: { first_name: string | null; last_name: string | null } | null) =>
  [f?.first_name, f?.last_name].filter(Boolean).join(" ") || "Unnamed fan";

export type Tier = { name: string; xp: number; reward: string };

export async function loadSeason() {
  const { staff, event } = await ctx();
  const [{ data: quest }, { data: fans }] = await Promise.all([
    db().from("quests").select("*").eq("event_id", event.id).eq("form", "season").order("created_at").limit(1).maybeSingle(),
    db().from("fans").select("id, first_name, last_name, colour, city, season_xp, xp").order("season_xp", { ascending: false }).limit(25),
  ]);
  const raw = obj(quest?.data).tiers;
  const tiers: Tier[] = (Array.isArray(raw) ? raw : []).map((t: any) => ({
    name: String(t?.name ?? ""),
    xp: Number(t?.xp ?? 0),
    reward: String(t?.reward ?? ""),
  }));
  return {
    staff,
    event,
    quest: quest ?? null,
    tiers,
    leaders: (fans ?? []).map((f) => ({ id: f.id, name: name(f), colour: f.colour, city: f.city, seasonXp: f.season_xp ?? 0, level: levelFor(f.xp ?? 0).name })),
  };
}
export type SeasonData = Awaited<ReturnType<typeof loadSeason>>;

export async function loadPlaces() {
  const { staff, event } = await ctx();
  const { data: places } = await db().from("places").select("*").eq("event_id", event.id).order("name");
  const ids = (places ?? []).map((p) => p.id);
  const { data: steps } = ids.length ? await db().from("quest_steps").select("place_id").in("place_id", ids) : { data: [] as { place_id: string | null }[] };
  const uses: Record<string, number> = {};
  for (const s of steps ?? []) if (s.place_id) uses[s.place_id] = (uses[s.place_id] ?? 0) + 1;
  return { staff, event, places: places ?? [], uses };
}
export type PlacesData = Awaited<ReturnType<typeof loadPlaces>>;

export async function loadPartners() {
  const { staff, event } = await ctx();
  const [{ data: quests }, { data: rewards }, { data: contacts }] = await Promise.all([
    db().from("quests").select("id, title, brand, status, form, summary, data, created_at").eq("event_id", event.id),
    db().from("rewards").select("id, name, brand, stock, stock_total").eq("event_id", event.id),
    db().from("staff").select("id, name, email, brand").eq("role", "brand"),
  ]);
  const qids = (quests ?? []).map((q) => q.id);
  const rids = (rewards ?? []).map((r) => r.id);
  const [{ data: done }, { data: tickets }] = await Promise.all([
    qids.length ? db().from("quest_completions").select("quest_id").in("quest_id", qids) : Promise.resolve({ data: [] as { quest_id: string }[] }),
    rids.length ? db().from("tickets").select("reward_id, status").in("reward_id", rids) : Promise.resolve({ data: [] as { reward_id: string; status: string }[] }),
  ]);
  const brands = new Map<string, { brand: string; contacts: { name: string; email: string | null }[]; live: number; pending: number; draft: number; other: number; completions: number; redemptions: number; rewards: number }>();
  const get = (b: string) => {
    if (!brands.has(b)) brands.set(b, { brand: b, contacts: [], live: 0, pending: 0, draft: 0, other: 0, completions: 0, redemptions: 0, rewards: 0 });
    return brands.get(b)!;
  };
  const questBrand = new Map<string, string>();
  for (const q of quests ?? []) {
    if (!q.brand) continue;
    questBrand.set(q.id, q.brand);
    const b = get(q.brand);
    if (q.status === "live") b.live++;
    else if (q.status === "pending") b.pending++;
    else if (q.status === "draft") b.draft++;
    else b.other++;
  }
  const rewardBrand = new Map<string, string>();
  for (const r of rewards ?? []) {
    if (!r.brand) continue;
    rewardBrand.set(r.id, r.brand);
    get(r.brand).rewards++;
  }
  for (const c of contacts ?? []) if (c.brand) get(c.brand).contacts.push({ name: c.name, email: c.email });
  for (const d of done ?? []) {
    const b = questBrand.get(d.quest_id);
    if (b) get(b).completions++;
  }
  for (const t of tickets ?? []) {
    const b = rewardBrand.get(t.reward_id);
    if (b && t.status === "redeemed") get(b).redemptions++;
  }
  const pending = (quests ?? []).filter((q) => q.status === "pending").map((q) => ({ id: q.id, title: q.title, brand: q.brand, form: q.form, summary: q.summary }));
  return { staff, event, brands: [...brands.values()].sort((a, b) => a.brand.localeCompare(b.brand)), pending };
}
export type PartnersData = Awaited<ReturnType<typeof loadPartners>>;

export async function loadFraud() {
  const { staff, event } = await ctx();
  const [{ data: flags }, { data: fans }] = await Promise.all([
    db().from("flags").select("*").order("created_at", { ascending: false }).limit(200),
    db().from("fans").select("id, first_name, last_name, status, colour").order("first_name").limit(500),
  ]);
  const byId = new Map((fans ?? []).map((f) => [f.id, f]));
  const rank: Record<string, number> = { open: 0, upheld: 1, cleared: 2 };
  const list = (flags ?? [])
    .map((f) => ({ ...f, fanName: name(byId.get(f.fan_id)), fanStatus: byId.get(f.fan_id)?.status ?? "active", colour: byId.get(f.fan_id)?.colour ?? "#8c6bff" }))
    .sort((a, b) => (rank[a.status] ?? 3) - (rank[b.status] ?? 3));
  return {
    staff,
    event,
    flags: list,
    open: list.filter((f) => f.status === "open").length,
    onHold: (fans ?? []).filter((f) => f.status === "hold").length,
    fans: (fans ?? []).filter((f) => f.status === "active").map((f) => ({ id: f.id, name: name(f) })),
  };
}
export type FraudData = Awaited<ReturnType<typeof loadFraud>>;

const median = (xs: number[]) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

export async function loadAnalytics() {
  const { staff, event } = await ctx();
  const { data: quests } = await db().from("quests").select("id, title, status").eq("event_id", event.id);
  const qids = (quests ?? []).map((q) => q.id);
  const none = Promise.resolve({ data: [] as any[] });
  const [{ data: steps }, { data: comps }, { data: done }] = await Promise.all([
    qids.length ? db().from("quest_steps").select("id, proof_type, quest_id").in("quest_id", qids) : none,
    qids.length ? db().from("completions").select("fan_id, quest_id, step_id, status, score, created_at").in("quest_id", qids).limit(10000) : none,
    qids.length ? db().from("quest_completions").select("fan_id, quest_id, ticket_id, completed_at").in("quest_id", qids).limit(10000) : none,
  ]);
  const ticketIds = (done ?? []).map((d: any) => d.ticket_id).filter(Boolean);
  const { data: tickets } = ticketIds.length ? await db().from("tickets").select("id, fan_id, status").in("id", ticketIds) : { data: [] as { id: string; fan_id: string; status: string }[] };

  const started = new Set((comps ?? []).map((c: any) => c.fan_id));
  const finished = new Set((done ?? []).map((d: any) => d.fan_id));
  const prized = new Set((tickets ?? []).map((t) => t.fan_id));
  const collected = new Set((tickets ?? []).filter((t) => t.status === "redeemed").map((t) => t.fan_id));
  const funnel = [
    { label: "Started a quest", n: started.size },
    { label: "Completed a quest", n: finished.size },
    { label: "Got a prize", n: prized.size },
    { label: "Collected it", n: collected.size },
  ];

  const proofOf = new Map((steps ?? []).map((s: any) => [s.id, s.proof_type as string]));
  const byProof = new Map<string, { passed: number; review: number; rejected: number; scores: number[] }>();
  const byDay = new Map<string, number>();
  let passed = 0, review = 0, rejected = 0;
  for (const c of comps ?? []) {
    const p = proofOf.get(c.step_id) ?? "other";
    if (!byProof.has(p)) byProof.set(p, { passed: 0, review: 0, rejected: 0, scores: [] });
    const row = byProof.get(p)!;
    if (c.status === "passed") { row.passed++; passed++; }
    else if (c.status === "review") { row.review++; review++; }
    else { row.rejected++; rejected++; }
    if (typeof c.score === "number") row.scores.push(c.score);
    const day = String(c.created_at).slice(0, 10);
    byDay.set(day, (byDay.get(day) ?? 0) + 1);
  }
  const total = passed + review + rejected;
  const doneBy = new Map<string, number>();
  for (const d of done ?? []) doneBy.set(d.quest_id, (doneBy.get(d.quest_id) ?? 0) + 1);
  const stepsBy = new Map<string, number>();
  for (const c of comps ?? []) stepsBy.set(c.quest_id, (stepsBy.get(c.quest_id) ?? 0) + 1);
  const aiScores = (comps ?? []).filter((c: any) => ["photo_ai", "video_ai"].includes(proofOf.get(c.step_id) ?? "") && typeof c.score === "number").map((c: any) => c.score as number);

  return {
    staff,
    event,
    funnel,
    totals: { total, passed, review, rejected, questsDone: (done ?? []).length, tickets: (tickets ?? []).length },
    rates: {
      pass: total ? passed / total : 0,
      review: total ? review / total : 0,
      reject: total ? rejected / total : 0,
    },
    medianAi: median(aiScores),
    aiCount: aiScores.length,
    byProof: [...byProof.entries()].map(([proof, v]) => ({ proof, n: v.passed + v.review + v.rejected, passed: v.passed, review: v.review, rejected: v.rejected, median: median(v.scores) })).sort((a, b) => b.n - a.n),
    byQuest: (quests ?? []).map((q) => ({ id: q.id, title: q.title, status: q.status, steps: stepsBy.get(q.id) ?? 0, done: doneBy.get(q.id) ?? 0 })).sort((a, b) => b.steps - a.steps).slice(0, 12),
    byDay: [...byDay.entries()].sort((a, b) => a[0].localeCompare(b[0])).slice(-14).map(([day, n]) => ({ day, n })),
  };
}
export type AnalyticsData = Awaited<ReturnType<typeof loadAnalytics>>;

export async function loadFans(sp: { q?: string; level?: string; status?: string; fan?: string }) {
  const { staff, event } = await ctx();
  const q = (sp.q ?? "").replace(/[%,()*\\]/g, " ").trim().slice(0, 60);
  let query = db().from("fans").select("id, first_name, last_name, colour, city, xp, season_xp, points, streak, status, onboarded").order("xp", { ascending: false }).limit(200);
  if (q) query = query.or(`first_name.ilike.%${q}%,last_name.ilike.%${q}%,city.ilike.%${q}%`);
  if (sp.status && ["active", "hold", "deleting"].includes(sp.status)) query = query.eq("status", sp.status);
  const lv = LEVELS.findIndex((l) => l.name.toLowerCase() === (sp.level ?? "").toLowerCase());
  if (lv >= 0) {
    query = query.gte("xp", LEVELS[lv].min);
    if (LEVELS[lv + 1]) query = query.lt("xp", LEVELS[lv + 1].min);
  }
  const { data: fans } = await query;
  const ids = (fans ?? []).map((f) => f.id);
  const { data: done } = ids.length ? await db().from("quest_completions").select("fan_id").in("fan_id", ids).limit(10000) : { data: [] as { fan_id: string }[] };
  const count: Record<string, number> = {};
  for (const d of done ?? []) count[d.fan_id] = (count[d.fan_id] ?? 0) + 1;

  let open: null | { id: string; name: string; status: string; completions: { id: string; quest: string; step: string; status: string; score: number | null; at: string }[] } = null;
  if (sp.fan) {
    const { data: fan } = await db().from("fans").select("id, first_name, last_name, status").eq("id", sp.fan).maybeSingle();
    if (fan) {
      const { data: comps } = await db().from("completions").select("id, quest_id, step_id, status, score, created_at").eq("fan_id", fan.id).order("created_at", { ascending: false }).limit(12);
      const [{ data: qs }, { data: ss }] = await Promise.all([
        db().from("quests").select("id, title").in("id", [...new Set((comps ?? []).map((c) => c.quest_id))].concat("-")),
        db().from("quest_steps").select("id, title").in("id", [...new Set((comps ?? []).map((c) => c.step_id))].concat("-")),
      ]);
      const qt = new Map((qs ?? []).map((x) => [x.id, x.title]));
      const st = new Map((ss ?? []).map((x) => [x.id, x.title]));
      open = { id: fan.id, name: name(fan), status: fan.status, completions: (comps ?? []).map((c) => ({ id: c.id, quest: qt.get(c.quest_id) ?? c.quest_id, step: st.get(c.step_id) ?? c.step_id, status: c.status, score: c.score, at: c.created_at })) };
    }
  }
  return {
    staff,
    event,
    q,
    level: lv >= 0 ? LEVELS[lv].name : "",
    status: sp.status ?? "",
    levels: LEVELS.map((l) => l.name),
    fans: (fans ?? []).map((f) => ({ id: f.id, name: name(f), colour: f.colour, city: f.city, xp: f.xp ?? 0, points: f.points ?? 0, streak: f.streak ?? 0, status: f.status, level: levelFor(f.xp ?? 0).name, quests: count[f.id] ?? 0 })),
    open,
  };
}
export type FansData = Awaited<ReturnType<typeof loadFans>>;

export const ROLES = ["owner", "organizer", "moderator", "brand", "artist", "crew_lead", "crew"] as const;

export async function loadTeam() {
  const { staff, event } = await ctx();
  const [{ data: team }, { data: places }] = await Promise.all([
    db().from("staff").select("id, name, email, role, org, brand, artist, stand_place_id, stand_code, user_id, created_at").order("name"),
    db().from("places").select("id, name, kind").eq("event_id", event.id).order("name"),
  ]);
  const placeName = new Map((places ?? []).map((p) => [p.id, p.name]));
  const members = (team ?? []).map((m) => ({ ...m, stand: m.stand_place_id ? placeName.get(m.stand_place_id) ?? null : null, me: m.id === staff.id }));
  const groups = ROLES.map((role) => ({ role, members: members.filter((m) => m.role === role) })).filter((g) => g.members.length);
  return { staff, event, groups, total: members.length, places: places ?? [], roles: [...ROLES], canManage: ["owner", "organizer"].includes(staff.role) };
}
export type TeamData = Awaited<ReturnType<typeof loadTeam>>;

/** The services of the design. State (on / off, last sync) lives in events.data.integrations. */
export const INTEGRATIONS = [
  { key: "ticketing", name: "Ticketing", text: "Checks that a ticket is real and which days it covers.", used: "Ticket scan", colour: "#ffc83a", icon: "M3 8a2 2 0 0 0 0 4v5h18v-5a2 2 0 0 1 0-4V5H3zM14 5v12" },
  { key: "spotify", name: "Music streaming", text: "Counts listening minutes, with the fan's consent.", used: "Listening", colour: "#4cd3ff", icon: "M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z" },
  { key: "activity", name: "Activity tracker", text: "Reads distance for movement quests.", used: "Movement", colour: "#d4ff3a", icon: "M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" },
  { key: "payments", name: "Partner payments", text: "Confirms a purchase at a partner without a receipt code.", used: "Partner payment", colour: "#ff5b3a", icon: "M3 6h18v12H3zM3 10h18M7 15h4" },
  { key: "social", name: "Social posts", text: "Checks that a tagged post is public and still up.", used: "Post check", colour: "#8c6bff", icon: "M4 10v4l3 .500v-5zM7 9.500L19 5v14L7 14.500M9 15v4h3v-3" },
  { key: "audio", name: "Audio recognition", text: "Matches a short clip against the set that is playing.", used: "Audio match", colour: "#3ddc84", icon: "M4 12h2l2-6 4 12 3-9 2 3h3" },
  { key: "push", name: "Push notifications", text: "Sends quest drops and prize reminders to phones.", used: "Push", colour: "#f7f3ea", icon: "M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" },
  { key: "nfc", name: "NFC posts", text: "Reads the tap posts placed around the venue.", used: "Tap a post", colour: "#ffb020", icon: "M6 8a6 6 0 0 1 0 8M10 5a10 10 0 0 1 0 14M14 9a4 4 0 0 1 0 6" },
] as const;

export async function loadIntegrations() {
  const { staff, event } = await ctx();
  const state = obj(obj(event.data).integrations);
  const items = INTEGRATIONS.map((i) => {
    const s = obj(state[i.key]);
    return { ...i, on: s.on === true, syncedAt: typeof s.synced_at === "string" ? (s.synced_at as string) : null, by: typeof s.by === "string" ? (s.by as string) : null };
  });
  return { staff, event, items, connected: items.filter((i) => i.on).length };
}
export type IntegrationsData = Awaited<ReturnType<typeof loadIntegrations>>;
