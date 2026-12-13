// Demo data for SIDEQUEST (event Aurora). Idempotent: catalog tables are upserted by id, activity tables are wiped
// and written again. Run: npm run seed  (= node --env-file=.env.local scripts/seed.mjs)
import { createClient } from "@supabase/supabase-js";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { seedMedia } from "./seed-media.mjs";
import { IMG, places, rewards, quests, badges, fanList, artists, feedLines } from "../supabase/seed/catalog.mjs";

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
const EVENT = "aurora";
const TZ = "Europe/Bucharest";
const now = Date.now();
const MIN = 60_000, HOUR = 60 * MIN, DAY = 24 * HOUR;
const iso = (ms) => new Date(ms).toISOString();
const ago = (ms) => iso(now - ms);
const inMs = (ms) => iso(now + ms);

// same helpers as lib/engine.ts
const today = (d = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d);
function isoWeek(d = new Date()) {
  const [y, m, dd] = today(d).split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, dd));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const w = Math.ceil(((t.getTime() - y0.getTime()) / 86400000 + 1) / 7);
  return `${t.getUTCFullYear()}-W${String(w).padStart(2, "0")}`;
}
const TODAY = today();
// a moment on the local calendar day k days back, at the given local hour (keeps period and completed_at on the same day)
const localParts = (d) => Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(d).map((x) => [x.type, Number(x.value)]));
const dayAt = (k, hour, minute = 0) => {
  const p = localParts(new Date(now));
  const midnight = now - (p.hour * 3600 + p.minute * 60 + p.second) * 1000;
  return iso(midnight - k * DAY + hour * HOUR + minute * MIN);
};
const dayOf = (k) => today(new Date(now - k * DAY));
const YESTERDAY = today(new Date(now - DAY));
const DAY_BEFORE = today(new Date(now - 2 * DAY));
const WEEK = isoWeek();
const LAST_WEEK = isoWeek(new Date(now - 7 * DAY));

const uuid = (name) => {
  const h = createHash("md5").update("sidequest:" + name).digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
};
// deterministic pseudo random
let seedN = 7;
const rnd = () => ((seedN = (seedN * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const pick = (a) => a[Math.floor(rnd() * a.length)];

const fail = (what, error) => { if (error) { console.error(`FAILED ${what}: ${error.message}`); process.exitCode = 1; } };
async function upsert(table, rows, onConflict = "id") {
  if (!rows.length) return;
  for (let i = 0; i < rows.length; i += 200) {
    const { error } = await db.from(table).upsert(rows.slice(i, i + 200), { onConflict });
    fail(`upsert ${table}`, error);
  }
}
async function insert(table, rows) {
  if (!rows.length) return [];
  const out = [];
  for (let i = 0; i < rows.length; i += 200) {
    const { data, error } = await db.from(table).insert(rows.slice(i, i + 200)).select();
    fail(`insert ${table}`, error);
    out.push(...(data ?? []));
  }
  return out;
}
async function wipe(table, col = "id") {
  const { error } = await db.from(table).delete().not(col, "is", null);
  fail(`wipe ${table}`, error);
}

// ---------- auth users ----------
let allUsers = null;
async function listAllUsers() {
  if (allUsers) return allUsers;
  allUsers = [];
  for (let page = 1; page < 20; page++) {
    const { data, error } = await db.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) { fail("listUsers", error); break; }
    allUsers.push(...data.users);
    if (data.users.length < 1000) break;
  }
  return allUsers;
}
async function ensureUser(email, password) {
  const attrs = password ? { email, password, email_confirm: true } : { email, email_confirm: true };
  const created = await db.auth.admin.createUser(attrs);
  if (created.data?.user) return created.data.user.id;
  const found = (await listAllUsers()).find((u) => (u.email ?? "").toLowerCase() === email);
  if (!found) { fail(`auth user ${email}`, created.error ?? new Error("not found")); return null; }
  if (password) {
    const { error } = await db.auth.admin.updateUserById(found.id, { password, email_confirm: true });
    fail(`password for ${email}`, error);
  }
  return found.id;
}

async function main() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SECRET_KEY) throw new Error("Missing Supabase env (.env.local)");
  if (!process.env.DEMO_PASSWORD) throw new Error("Missing DEMO_PASSWORD in .env.local");
  await seedMedia();

  // ---------- wipe activity (children first) ----------
  for (const [t, c] of [["inbox_reads", "fan_id"], ["quest_completions", "fan_id"], ["completions", "id"], ["tickets", "id"], ["ledger", "id"],
    ["feed", "id"], ["inbox", "id"], ["flags", "id"], ["friendships", "fan_id"], ["fan_badges", "fan_id"], ["live_moments", "id"]]) await wipe(t, c);

  // ---------- events ----------
  await upsert("events", [
    {
      id: EVENT, name: "Aurora", kind: "festival", city: "Bucharest", venue: "Lakeside Park", status: "live", organizer: "Northlight Events",
      starts_at: ago(DAY + 4 * HOUR), ends_at: inMs(2 * DAY), img: IMG.lake,
      description: "Three nights of music on the lake shore. Six stages, a tunnel of light, and side quests between the sets.",
      data: {
        season: "Aurora Summer", chapter: "Chapter 2", day: 2, days: 3, wall_url: "sidequest.example/aurora",
        stats: { playing_now: 4812, quests_today: 12406, prizes_won: 1284, handed_out_today: 1284, points_spent: 86400, flagged_today: 14, quests_voided: 22, false_alarm_rate: 0.04 },
        integrations: [
          { id: "tickets", name: "Aurora tickets", kind: "Ticketing", status: "connected" },
          { id: "payments", name: "Mar Cafe till", kind: "Partner payments", status: "connected" },
          { id: "music", name: "Music streaming", kind: "Listening", status: "connected" },
          { id: "activity", name: "Activity tracker", kind: "Movement", status: "connected" },
          { id: "social", name: "Public posts", kind: "Social", status: "connected" },
          { id: "push", name: "Push notifications", kind: "Messaging", status: "connected" },
          { id: "crm", name: "Northlight CRM", kind: "Export", status: "not_connected" },
        ],
        rules: { zone_radius_m: 60, min_minutes_inside: 2, top_speed_kmh: 120, photo_pass_score: 0.8, same_photo_check: true, accounts_per_phone: 2, wrong_codes_before_pause: 3, pause_minutes: 10 },
        partners: [
          { brand: "Brisa", kind: "Drinks", contact: "Dana Marin", status: "Active", fans_reached: 6420, budget: "88 of 300 cans" },
          { brand: "Nord", kind: "Apparel", contact: "Mara Stan", status: "Active", fans_reached: 2180, budget: "36% of 1,000 codes" },
          { brand: "Lumen", kind: "Light installation", contact: "Ilinca Dobre", status: "Active", fans_reached: 3120, budget: "6 of 20 tours" },
          { brand: "Mar Cafe", kind: "Cafe", contact: "Paul Enache", status: "Active", fans_reached: 1940, budget: "No cap" },
          { brand: "Polar Market", kind: "Winter market", contact: "Sorin Vasile", status: "Invited", fans_reached: 0, budget: "Not started" },
        ],
        teams: [
          { name: "The Night Owls", xp: 8420 }, { name: "Lake Stage Regulars", xp: 7910 }, { name: "Brisa Believers", xp: 7105 }, { name: "Front Row Ears", xp: 6880 },
        ],
        chapters: [
          { name: "Warm-up", month: "June", status: "done" }, { name: "Aurora", month: "July", status: "now" }, { name: "Afterglow", month: "August", status: "next" },
        ],
      },
    },
    {
      id: "polar-market", name: "Polar Market", kind: "market", city: "Bucharest", venue: "Old Town Square", status: "draft", organizer: "Northlight Events",
      starts_at: inMs(40 * DAY), ends_at: inMs(64 * DAY), img: IMG.winter,
      description: "A winter night market with 24 doors, one a day. Opens when the first snow is promised.",
      data: { season: "Polar Winter", stats: {}, integrations: [], partners: [] },
    },
    {
      id: "floralia", name: "Floralia Spring", kind: "garden", city: "Bucharest", venue: "Botanical Garden", status: "ended", organizer: "Northlight Events",
      starts_at: ago(200 * DAY), ends_at: ago(140 * DAY), img: IMG.blossom,
      description: "Twelve species, one herbarium, filled in by teams across the city gardens.",
      data: { season: "Floralia Spring", stats: { players: 2140, quests_done: 9820, prizes_won: 412 }, integrations: [], partners: [] },
    },
  ]);

  // ---------- places ----------
  await upsert("places", places.map((p) => ({ event_id: EVENT, data: {}, ...p })));

  // ---------- rewards (held is set after the tickets) ----------
  await upsert("rewards", rewards.map((r, i) => ({ event_id: EVENT, status: "live", held: 0, sort: i + 1, data: {}, ...r })));

  // ---------- quests + steps ----------
  const questRows = [], stepRows = [];
  quests.forEach((q, i) => {
    const { steps, ...rest } = q;
    questRows.push({
      event_id: EVENT, status: "live", featured: false, sort: i + 1, points: 0, brand: null, reward_id: null, story: null,
      // the season runs past the event (47 days left); everything else closes with the event
      starts_at: ago(DAY + 4 * HOUR), ends_at: rest.form === "season" ? inMs(47 * DAY) : inMs(2 * DAY),
      requires: {}, anti_cheat: { zone_radius_m: 60, min_minutes_inside: 2, one_per_period: true }, on_fail: { retry: true }, data: {}, created_by: null,
      ...rest,
    });
    steps.forEach((s, k) => stepRows.push({ id: `${q.id}-${k + 1}`, quest_id: q.id, idx: k + 1, summary: null, place_id: null, xp: 0, img: q.img, config: {}, ...s }));
  });
  await upsert("quests", questRows);
  await upsert("quest_steps", stepRows);
  for (const q of quests) {
    // drop steps of seeded quests that are no longer in the catalog
    const keep = q.steps.map((_, k) => `${q.id}-${k + 1}`);
    const { error } = await db.from("quest_steps").delete().eq("quest_id", q.id).not("id", "in", `(${keep.map((s) => `"${s}"`).join(",")})`);
    fail("trim steps", error);
  }
  const stepsOf = (qid) => stepRows.filter((s) => s.quest_id === qid);
  const questById = Object.fromEntries(questRows.map((q) => [q.id, q]));

  // ---------- schedule ----------
  const slot = (id, artist, stage, startMin, lenMin, xp) => {
    const a = artists[artist];
    return { id: `set-${id}`, event_id: EVENT, artist, stage, genre: a.genre, img: a.img, starts_at: iso(now + startMin * MIN), ends_at: iso(now + (startMin + lenMin) * MIN), data: { xp, about: a.about } };
  };
  const schedule = [
    slot("y1", "Tall Grass", "Small Stage", -24 * 60 - 120, 60, 60),
    slot("y2", "Vera Sol", "Main Stage", -24 * 60 - 30, 75, 100),
    slot("y3", "Kilo Marin", "Forest Stage", -24 * 60 + 60, 90, 60),
    slot("n1", "Luna Vale", "Small Stage", -20, 70, 80),
    slot("n2", "Mono Fjord", "Forest Stage", -35, 90, 60),
    slot("n3", "Ilinca Rae", "Main Stage", -10, 75, 100),
    slot("n4", "Hollow Coast", "Lake Stage", -15, 60, 60),
    slot("l1", "Lumen goes dark", "Lumen", 75, 10, 150),
    slot("l2", "Soft Thunder", "Main Stage", 120, 75, 120),
    slot("l3", "North Pine", "Small Stage", 95, 60, 80),
    slot("l4", "Odd Harbor", "Forest Stage", 110, 80, 60),
    slot("l5", "Closing fireworks", "Lake Stage", 210, 20, 100),
    slot("t1", "The Lanterns", "Small Stage", 24 * 60 - 60, 60, 80),
    slot("t2", "Vera Sol", "Lake Stage", 24 * 60, 70, 80),
    slot("t3", "Kilo Marin", "Forest Stage", 24 * 60 + 45, 90, 60),
    slot("t4", "Ilinca Rae", "Main Stage", 24 * 60 + 90, 80, 120),
  ];
  await upsert("schedule", schedule);
  {
    const { error } = await db.from("schedule").delete().eq("event_id", EVENT).not("id", "in", `(${schedule.map((s) => `"${s.id}"`).join(",")})`);
    fail("trim schedule", error);
  }

  // ---------- badges ----------
  await upsert("badges", badges.map((b, i) => ({ sort: i + 1, data: {}, ...b })));

  // ---------- fans ----------
  const fanIds = {};
  for (const f of fanList) fanIds[f.key] = await ensureUser(`${f.key}@example.com`);
  const fanRows = fanList.filter((f) => fanIds[f.key]).map((f) => ({
    id: fanIds[f.key], first_name: f.first, last_name: f.last, colour: f.colour, city: f.city ?? "Bucharest", tastes: f.tastes,
    connections: { tickets: true, music: f.key !== "dan", activity: ["ana", "matei", "vlad", "bogdan"].includes(f.key), social: f.key !== "sorin" },
    permissions: { location: true, camera: true, notifications: f.key !== "dan", motion: true },
    settings: { push: true, email: false, live_moments: true, friends_activity: true, public_profile: true, show_on_leaderboard: true },
    xp: f.xp, season_xp: f.season, points: f.points, streak: f.streak, streak_freezes: f.freezes ?? 1,
    last_quest_day: f.key === "ana" ? YESTERDAY : pick([TODAY, TODAY, YESTERDAY]),
    invite_code: f.code, invited_by: null, status: f.status ?? "active", delete_after: null, onboarded: true,
    created_at: ago((f.joined ?? 40) * DAY),
  }));
  await upsert("fans", fanRows);
  const ANA = fanIds.ana;
  // Ioana joined from Ana's invite
  if (fanIds.ioana && ANA) fail("invited_by", (await db.from("fans").update({ invited_by: ANA }).eq("id", fanIds.ioana)).error);
  const fanByKey = Object.fromEntries(fanList.map((f) => [f.key, { ...f, id: fanIds[f.key] }]));

  // ---------- friendships ----------
  const pairs = [["ana", "ioana"], ["ana", "vlad"], ["ana", "matei"], ["ana", "dan"], ["ana", "ruxi"], ["ana", "elena"], ["ioana", "vlad"], ["vlad", "matei"], ["ioana", "ruxi"], ["ruxi", "elena"], ["tudor", "irina"], ["bogdan", "mara"]];
  await insert("friendships", pairs.flatMap(([a, b]) => [
    { fan_id: fanIds[a], friend_id: fanIds[b], created_at: ago(20 * DAY) }, { fan_id: fanIds[b], friend_id: fanIds[a], created_at: ago(20 * DAY) },
  ]));

  // ---------- staff ----------
  const pw = process.env.DEMO_PASSWORD;
  const staffAuth = [
    { email: "organizer@example.com", name: "Radu Pop", role: "owner", org: "Northlight Events" },
    { email: "moderator@example.com", name: "Tibi Rusu", role: "moderator", org: "Northlight Events" },
    { email: "brand@example.com", name: "Dana Marin", role: "brand", org: "Brisa", brand: "Brisa" },
    { email: "artist@example.com", name: "Luna Vale", role: "artist", org: "Northlight Events", artist: "Luna Vale" },
  ];
  const staffRows = [];
  for (const s of staffAuth) {
    const user_id = await ensureUser(s.email, pw);
    staffRows.push({ id: uuid("staff:" + s.email), user_id, brand: null, artist: null, stand_place_id: null, stand_code: null, pin: null, ...s });
  }
  const crew = [
    { name: "Paul Enache", email: "paul@northlight.example", role: "crew_lead", org: "Northlight Events", brand: "Brisa", stand_place_id: "brisa-stand", stand_code: "BRISA-1", pin: "4821" },
    { name: "Mara Stan", email: "mara@northlight.example", role: "crew", org: "Northlight Events", brand: "Nord", stand_place_id: "nord-stand", stand_code: "NORD-1", pin: "7305" },
    { name: "Sorin Vasile", email: "sorin@northlight.example", role: "crew", org: "Northlight Events", brand: "Lumen", stand_place_id: "lumen", stand_code: "LUMEN-1", pin: "1964" },
    { name: "Ilinca Dobre", email: "ilinca@northlight.example", role: "crew", org: "Northlight Events", brand: "Mar Cafe", stand_place_id: "mar-cafe", stand_code: "MAR-1", pin: "5270" },
    { name: "Tudor Iacob", email: "tudor@northlight.example", role: "crew", org: "Northlight Events", brand: null, stand_place_id: "prize-desk", stand_code: "AURORA-1", pin: "3618" },
  ];
  crew.forEach((c, i) => staffRows.push({ id: uuid("staff:" + c.stand_code), user_id: null, artist: null, created_at: ago(30 * DAY - i * MIN), ...c }));
  staffRows.forEach((s, i) => { if (!s.created_at) s.created_at = ago(20 * DAY - i * MIN); });
  {
    // the dev login picks the oldest crew row: keep Paul (Brisa stand) first
    const { error } = await db.from("staff").delete().not("id", "in", `(${staffRows.map((s) => s.id).join(",")})`);
    fail("trim staff", error);
  }
  await upsert("staff", staffRows);
  const crewLead = staffRows.find((s) => s.stand_code === "BRISA-1");
  // the app writes the crew member's name on a scanned ticket
  const crewName = (stand) => (staffRows.find((s) => s.stand_code === stand) ?? crewLead).name;
  const organizer = staffRows.find((s) => s.role === "owner");

  // ---------- completions ----------
  const completions = [], questDone = [], tickets = [], ledger = [];
  const passed = (fanKey, stepId, period, at, extra = {}) => {
    const st = stepRows.find((s) => s.id === stepId);
    completions.push({ id: uuid(`c:${fanKey}:${stepId}:${period}`), fan_id: fanIds[fanKey], quest_id: st.quest_id, step_id: stepId, period, status: "passed", score: null, proof: { seeded: true }, reason: null, created_at: at, ...extra });
  };
  const ticket = (fanKey, rewardId, code, status, opts = {}) => {
    const t = {
      id: uuid(`t:${code}`), code, fan_id: fanIds[fanKey], reward_id: rewardId, source: opts.source ?? "quest", quest_id: opts.quest ?? null, status,
      created_at: opts.at ?? ago(2 * HOUR), expires_at: opts.expires ?? inMs(3 * HOUR),
      redeemed_at: status === "redeemed" ? (opts.redeemed ?? ago(HOUR)) : null, redeemed_by: status === "redeemed" ? crewName(opts.stand ?? "BRISA-1") : null, stand: status === "redeemed" ? (opts.stand ?? "BRISA-1") : null,
    };
    tickets.push(t);
    return t;
  };
  const finish = (fanKey, qid, period, at, ticketId = null) => {
    const q = questById[qid];
    for (const s of stepsOf(qid)) if (!completions.some((c) => c.fan_id === fanIds[fanKey] && c.step_id === s.id && c.period === period)) passed(fanKey, s.id, period, at);
    questDone.push({ fan_id: fanIds[fanKey], quest_id: qid, period, xp: q.xp, points: q.points, ticket_id: ticketId, completed_at: at });
  };

  // Ana: chains half done, collections started, yesterday's dailies done, today's dailies open
  passed("ana", "road-to-aurora-1", "once", ago(3 * DAY));
  passed("ana", "road-to-aurora-2", "once", ago(DAY + 2 * HOUR));
  passed("ana", "light-behind-the-stage-1", "once", ago(3 * HOUR + 10 * MIN), { proof: { place_id: "lumen" } });
  passed("ana", "light-behind-the-stage-2", "once", ago(2 * HOUR + 50 * MIN), { proof: { code: "LUMEN-POST" } });
  passed("ana", "brisa-secret-recipe-1", "once", ago(5 * HOUR));
  passed("ana", "aurora-stages-1", "once", ago(DAY + HOUR));
  passed("ana", "aurora-stages-2", "once", ago(4 * HOUR));
  passed("ana", "city-murals-1", "once", ago(18 * MIN), { score: 0.91 });
  passed("ana", "city-murals-2", "once", ago(6 * DAY), { score: 0.88 });
  passed("ana", "city-murals-3", "once", ago(9 * DAY), { score: 0.86 });
  passed("ana", "city-murals-5", "once", ago(12 * DAY), { score: 0.9 });
  passed("ana", "aurora-playlist-1", WEEK, ago(DAY));
  passed("ana", "aurora-summer-1", "once", ago(2 * DAY));
  // streak 6: at least one daily finished on each of the six days before today (period = that day)
  finish("ana", "code-on-the-receipt", dayOf(1), dayAt(1, 15, 20));
  finish("ana", "three-questions-on-the-tram", dayOf(1), dayAt(1, 13, 5));
  finish("ana", "first-through-the-gate", dayOf(1), dayAt(1, 12, 10));
  finish("ana", "code-on-the-receipt", dayOf(2), dayAt(2, 15, 40));
  finish("ana", "catch-luna-vale", dayOf(3), dayAt(3, 20, 15));
  finish("ana", "three-questions-on-the-tram", dayOf(3), dayAt(3, 9, 30));
  finish("ana", "catch-luna-vale", dayOf(4), dayAt(4, 21, 5));
  finish("ana", "catch-luna-vale", dayOf(5), dayAt(5, 19, 45));
  finish("ana", "first-through-the-gate", dayOf(5), dayAt(5, 17, 20));
  finish("ana", "catch-luna-vale", dayOf(6), dayAt(6, 20, 30));
  finish("ana", "aurora-playlist", LAST_WEEK, ago(8 * DAY));
  ticket("ana", "brisa-can-shop", "BRS-KLN", "held", { source: "shop", at: ago(32 * MIN), expires: inMs(2 * HOUR + 28 * MIN) });
  finish("ana", "brisa-sunset-sip", dayOf(1), dayAt(1, 18, 30), null);
  ticket("ana", "free-espresso", "MRC-QTX", "held", { quest: "code-on-the-receipt", at: dayAt(1, 15, 20), expires: inMs(5 * HOUR) });
  ticket("ana", "nord-15", "NRD-FVE", "redeemed", { quest: "ten-km-with-nord", at: ago(8 * DAY), expires: inMs(6 * DAY), redeemed: ago(2 * DAY), stand: "NORD-1" });
  finish("ana", "ten-km-with-nord", LAST_WEEK, ago(8 * DAY));

  // proofs waiting for a moderator (photo_ai, score between review and pass)
  const proofImg = await readFile(path.resolve("supabase/seed/img", IMG.mural));
  const reviewOf = async (fanKey, stepId, score, at, img) => {
    const p = `${fanIds[fanKey]}/${stepId}.jpg`;
    const body = img ? await readFile(path.resolve("supabase/seed/img", img)) : proofImg;
    const { error } = await db.storage.from("proofs").upload(p, body, { contentType: "image/jpeg", upsert: true });
    fail("proof upload", error);
    passed(fanKey, stepId, "once", at, { status: "review", score, proof: { path: p } });
  };
  await reviewOf("ana", "city-murals-4", 0.72, ago(9 * MIN));
  await reviewOf("matei", "city-murals-6", 0.64, ago(14 * MIN));
  await reviewOf("dan", "team-photo-at-lumen-2", 0.78, ago(21 * MIN), IMG.friendsLight);
  passed("dan", "team-photo-at-lumen-1", "once", ago(40 * MIN), { proof: { members: ["Ioana", "Vlad"] } });

  // everyone else: a spread of activity for the leaderboards, stats and stock
  const others = fanList.filter((f) => f.key !== "ana" && f.status !== "hold");
  const dailies = ["code-on-the-receipt", "three-questions-on-the-tram", "first-through-the-gate", "brisa-sunset-sip", "catch-luna-vale"];
  let codeN = 0;
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const mkCode = () => { codeN++; const l = (n) => A[(codeN * 7 + n * 11 + Math.floor(rnd() * 24)) % 24]; return `${l(1)}${l(2)}${l(3)}-${l(4)}${l(5)}${l(6)}`; };
  others.forEach((f, i) => {
    dailies.forEach((qid, k) => { if ((i + k) % 3 !== 0) finish(f.key, qid, TODAY, ago((1 + ((i * 3 + k) % 9)) * 25 * MIN)); });
    if (i % 2 === 0) finish(f.key, "three-questions-on-the-tram", YESTERDAY, ago(DAY + (i + 1) * 20 * MIN));
    if (i % 3 === 0) finish(f.key, "ten-km-with-nord", WEEK, ago(DAY + i * HOUR), ticket(f.key, "nord-15", mkCode(), i % 2 ? "held" : "redeemed", { quest: "ten-km-with-nord", stand: "NORD-1", expires: inMs(4 * HOUR) }).id);
    if (i % 4 === 1) finish(f.key, "aurora-playlist", WEEK, ago(2 * DAY));
    // chains
    if (f.xp > 3000) {
      finish(f.key, "road-to-aurora", "once", ago(DAY + i * HOUR), ticket(f.key, "front-of-stage", mkCode(), "redeemed", { quest: "road-to-aurora", stand: "AURORA-1", redeemed: ago(20 * HOUR) }).id);
      finish(f.key, "brisa-secret-recipe", "once", ago((2 + i) * HOUR), ticket(f.key, "brisa-can", mkCode(), i % 2 ? "redeemed" : "held", { quest: "brisa-secret-recipe", expires: inMs(50 * MIN + i * 10 * MIN), redeemed: ago(90 * MIN) }).id);
    } else {
      stepsOf("road-to-aurora").slice(0, 1 + (i % 3)).forEach((s) => passed(f.key, s.id, "once", ago(DAY + i * HOUR)));
      stepsOf("brisa-secret-recipe").slice(0, i % 4).forEach((s) => passed(f.key, s.id, "once", ago((3 + i) * HOUR)));
    }
    stepsOf("light-behind-the-stage").slice(0, (i * 2) % 5).forEach((s) => passed(f.key, s.id, "once", ago((2 + i) * HOUR)));
    stepsOf("aurora-stages").slice(0, (i * 5) % 7).forEach((s) => passed(f.key, s.id, "once", ago((1 + i) * HOUR)));
    stepsOf("city-murals").slice(0, i % 4).forEach((s) => passed(f.key, s.id, "once", ago((5 + i) * DAY), { score: 0.9 }));
  });
  // Ioana finished the Lumen chain and still holds the backstage tour; Vlad finished the stages
  stepsOf("light-behind-the-stage").forEach((s) => { if (!completions.some((c) => c.fan_id === fanIds.ioana && c.step_id === s.id)) passed("ioana", s.id, "once", ago(50 * MIN)); });
  questDone.push({ fan_id: fanIds.ioana, quest_id: "light-behind-the-stage", period: "once", xp: 300, points: 150, completed_at: ago(45 * MIN), ticket_id: ticket("ioana", "backstage-tour", "LMN-TRV", "held", { quest: "light-behind-the-stage", at: ago(45 * MIN), expires: inMs(3 * HOUR + 15 * MIN) }).id });
  stepsOf("aurora-stages").forEach((s) => { if (!completions.some((c) => c.fan_id === fanIds.vlad && c.step_id === s.id)) passed("vlad", s.id, "once", ago(70 * MIN)); });
  questDone.push({ fan_id: fanIds.vlad, quest_id: "aurora-stages", period: "once", xp: 180, points: 100, completed_at: ago(65 * MIN), ticket_id: null });
  ticket("matei", "nord-tote", "TTE-BGA", "held", { source: "shop", at: ago(25 * MIN), expires: inMs(95 * MIN) });
  ticket("ruxi", "brisa-can-shop", "CAN-RXI", "redeemed", { source: "shop", at: ago(4 * HOUR), redeemed: ago(3 * HOUR) });
  ticket("elena", "free-espresso", "ESP-ELN", "expired", { quest: "code-on-the-receipt", at: ago(2 * DAY), expires: ago(DAY) });

  // de-duplicate (fan, step, period) and (fan, quest, period)
  const uniq = (rows, key) => [...new Map(rows.map((r) => [key(r), r])).values()];
  const compRows = uniq(completions, (c) => `${c.fan_id}|${c.step_id}|${c.period}`);
  const doneRows = uniq(questDone, (c) => `${c.fan_id}|${c.quest_id}|${c.period}`);
  await insert("tickets", tickets);
  await insert("completions", compRows);
  await insert("quest_completions", doneRows);

  // rewards.held = number of held tickets
  for (const r of rewards) {
    const held = tickets.filter((t) => t.reward_id === r.id && t.status === "held").length;
    fail("held", (await db.from("rewards").update({ held }).eq("id", r.id)).error);
  }

  // ---------- ledger ----------
  const led = (fanKey, kind, delta, reason, ref, at) => ledger.push({ fan_id: fanIds[fanKey], kind, delta, reason, ref, created_at: at });
  // Same shape as the app: "Step: <step title>" (step XP), "Quest: <quest title>" (quest XP + points), "Shop: <reward name>".
  const rewardName = Object.fromEntries(rewards.map((r) => [r.id, r.name]));
  const anaRows = [];
  for (const c of compRows.filter((x) => x.fan_id === ANA && x.status === "passed")) {
    const st = stepRows.find((x) => x.id === c.step_id);
    if (st.xp > 0) anaRows.push(["xp", st.xp, `Step: ${st.title}`, st.id, c.created_at]);
  }
  for (const d of doneRows.filter((x) => x.fan_id === ANA)) {
    const q = questById[d.quest_id];
    if (d.xp) anaRows.push(["xp", d.xp, `Quest: ${q.title}`, q.id, d.completed_at]);
    if (d.points) anaRows.push(["points", d.points, `Quest: ${q.title}`, q.id, d.completed_at]);
  }
  anaRows.push(
    ["points", -250, `Shop: ${rewardName["brisa-can-shop"]}`, "brisa-can-shop", ago(32 * MIN)],
    ["points", 100, "Season: Tier 2, Aurora Summer", "aurora-summer", ago(2 * DAY)],
    ["points", 100, "Invite: Ioana joined from your invite", "invite", ago(4 * DAY)],
    ["xp", 100, "Streak: One full week", "streak", ago(12 * DAY)],
    ["points", 100, "Season: Tier 1, Aurora Summer", "aurora-summer", ago(20 * DAY)],
  );
  const ana = fanByKey.ana;
  const sum = (k) => anaRows.filter((r) => r[0] === k).reduce((acc, r) => acc + r[1], 0);
  if (ana.xp - sum("xp") < 0 || ana.points - sum("points") < 0) fail("ana ledger", new Error(`seeded rows exceed the profile totals (xp ${sum("xp")}, points ${sum("points")})`));
  anaRows.push(["xp", ana.xp - sum("xp"), "Season: Warm-up chapter, June", "aurora-summer", ago(34 * DAY)]);
  anaRows.push(["points", ana.points - sum("points"), "Season: Warm-up chapter, June", "aurora-summer", ago(34 * DAY)]);
  anaRows.forEach((r) => led("ana", ...r));
  // others: what they finished in the seed, plus an opening row so the totals match
  for (const f of fanList.filter((x) => x.key !== "ana")) {
    let xp = 0, pts = 0;
    for (const d of doneRows.filter((x) => x.fan_id === fanIds[f.key])) {
      const q = questById[d.quest_id];
      if (xp + d.xp > f.xp || pts + d.points > f.points) continue;
      xp += d.xp; pts += d.points;
      led(f.key, "xp", d.xp, `Quest: ${q.title}`, q.id, d.completed_at);
      if (d.points) led(f.key, "points", d.points, `Quest: ${q.title}`, q.id, d.completed_at);
    }
    led(f.key, "xp", f.xp - xp, "Season: Warm-up chapter, June", "aurora-summer", ago(34 * DAY));
    if (f.points - pts) led(f.key, "points", f.points - pts, "Season: Warm-up chapter, June", "aurora-summer", ago(34 * DAY));
  }
  await insert("ledger", ledger.filter((l) => l.delta !== 0));

  // ---------- badges earned ----------
  const earned = [
    ["ana", "city-murals", 18 * MIN], ["ana", "one-full-week", 12 * DAY], ["ana", "front-row-ears", 3 * DAY], ["ana", "good-company", 4 * DAY],
    ["ioana", "good-company", 3 * DAY], ["vlad", "good-company", 8 * DAY],
    ["ioana", "first-chain", DAY], ["ioana", "top-100", 2 * DAY], ["ioana", "front-row-ears", 3 * DAY], ["ioana", "herbarium", 150 * DAY], ["ioana", "city-murals", 5 * DAY],
    ["vlad", "all-six-stages", 65 * MIN], ["vlad", "one-full-week", 9 * DAY], ["matei", "first-chain", 2 * DAY], ["matei", "top-100", 3 * DAY], ["matei", "early-bird", DAY],
    ["bogdan", "first-chain", 3 * DAY], ["bogdan", "top-100", 3 * DAY], ["bogdan", "all-six-stages", DAY], ["bogdan", "one-full-week", 20 * DAY],
    ["ruxi", "good-company", 6 * DAY], ["elena", "early-bird", DAY], ["dan", "early-bird", DAY], ["irina", "herbarium", 150 * DAY], ["mara", "one-full-week", 5 * DAY],
  ];
  await insert("fan_badges", earned.map(([k, b, t]) => ({ fan_id: fanIds[k], badge_id: b, earned_at: ago(t) })));

  // ---------- live moment ----------
  await insert("live_moments", [{
    id: uuid("live:lumen"), event_id: EVENT, quest_id: "light-behind-the-stage", title: "Lumen goes dark", artist: "Soft Thunder",
    starts_at: ago(2 * MIN), ends_at: inMs(3 * HOUR), started_by: organizer.id,
  }]);

  // ---------- inbox ----------
  const inboxRows = await insert("inbox", [
    { fan_id: ANA, kind: "live", title: "Live moment in 10 minutes", body: "Lumen goes dark tonight. You are 4 minutes away.", href: "/quests/chain?id=light-behind-the-stage", created_at: ago(MIN) },
    { fan_id: ANA, kind: "review", title: "Your photo was approved", body: "The Blue Heron mural counts. +40 XP.", href: "/history", created_at: ago(18 * MIN) },
    { fan_id: ANA, kind: "friend", title: "Vlad wants to team up", body: "Join his team for Floralia Spring.", href: "/quests/team?id=floralia-spring", created_at: ago(HOUR) },
    { fan_id: ANA, kind: "reward", title: "Your free espresso expires soon", body: "Show the code at Mar Cafe before the hold runs out.", href: "/rewards", created_at: ago(3 * HOUR) },
    { fan_id: ANA, kind: "season", title: "Season tier 2 unlocked", body: "Aurora Summer. Your reward is in the wallet.", href: "/season", created_at: ago(DAY + 2 * HOUR) },
    { fan_id: null, kind: "quest", title: "New weekly quests", body: "Three new quests, until Sunday.", href: "/quests", created_at: ago(3 * DAY) },
    { fan_id: null, kind: "live", title: "Aurora is live", body: "Gates are open. Six stages, one tunnel of light, and quests between the sets.", href: "/event", created_at: ago(DAY + 4 * HOUR) },
    { fan_id: null, kind: "reward", title: "Brisa cans are going fast", body: "212 of 300 collectible cans left at the Brisa stand.", href: "/quests/chain?id=brisa-secret-recipe", created_at: ago(5 * HOUR) },
    { fan_id: fanIds.andrei, kind: "hold", title: "Your account is on hold", body: "Three check-ins 40 km apart in 2 minutes. Tell us what happened and we will look again.", href: "/states/hold", created_at: ago(2 * HOUR) },
  ]);
  const readTitles = ["Your free espresso expires soon", "Season tier 2 unlocked", "New weekly quests", "Aurora is live"];
  await insert("inbox_reads", inboxRows.filter((r) => readTitles.includes(r.title)).map((r) => ({ fan_id: ANA, inbox_id: r.id })));

  // ---------- feed ----------
  const feedFans = fanList.filter((f) => f.status !== "hold");
  await insert("feed", feedLines.map((l, i) => {
    const f = l.fan ? fanByKey[l.fan] : feedFans[(i * 5 + 3) % feedFans.length];
    return { event_id: EVENT, kind: l.kind, first_name: f.first, colour: f.colour, text: l.text, meta: l.meta ?? {}, created_at: iso(now - Math.round(Math.pow(i, 1.6) * 2.2 * MIN) - 4000 * (i + 1)) };
  }));

  // ---------- flags ----------
  await insert("flags", [
    { id: uuid("flag:1"), fan_id: fanIds.andrei, rule: "Impossible travel", detail: "3 check-ins, 40 km apart, in 2 minutes. Risk score 0.94. Account on hold.", status: "open", fan_reply: null, created_at: ago(2 * HOUR) },
    { id: uuid("flag:2"), fan_id: fanIds.sorin, rule: "Mock location", detail: "The phone reports a location app in developer mode. Risk score 0.88.", status: "open", fan_reply: "I test apps for work and forgot to turn it off. I was at the Lake Stage all evening.", created_at: ago(3 * HOUR) },
    { id: uuid("flag:3"), fan_id: fanIds.tudor, rule: "Same photo, 5 accounts", detail: "One mural photo sent from five accounts. Quests voided. Risk score 0.91.", status: "open", fan_reply: null, created_at: ago(4 * HOUR) },
    { id: uuid("flag:4"), fan_id: fanIds.irina, rule: "A code went around", detail: "Brisa cap code used 41 times in 3 minutes, from 2 networks. Code retired. Risk score 0.86.", status: "open", fan_reply: null, created_at: ago(5 * HOUR) },
    { id: uuid("flag:5"), fan_id: fanIds.dan, rule: "One phone, 7 accounts", detail: "The same device signs in again and again. Watching. Risk score 0.82.", status: "cleared", fan_reply: "We share one phone in the family.", decided_by: organizer.id, decided_at: ago(DAY), created_at: ago(DAY + 3 * HOUR) },
  ]);

  // ---------- report ----------
  const tables = ["events", "places", "rewards", "quests", "quest_steps", "schedule", "badges", "fans", "staff", "friendships", "completions", "quest_completions",
    "tickets", "ledger", "fan_badges", "inbox", "inbox_reads", "feed", "flags", "live_moments"];
  const counts = {};
  for (const t of tables) {
    const { count, error } = await db.from(t).select("*", { count: "exact", head: true });
    counts[t] = error ? `error: ${error.message}` : count;
  }
  console.table(counts);
  const live = new Set(questRows.filter((q) => q.status === "live").map((q) => q.id));
  const types = new Set(stepRows.filter((s) => live.has(s.quest_id)).map((s) => s.proof_type));
  console.log(`live quests: ${live.size}, proof types on live quests: ${types.size}/22`);
  {
    const { data: rw } = await db.from("rewards").select("id, held");
    const { data: tk } = await db.from("tickets").select("reward_id").eq("status", "held");
    const bad = (rw ?? []).filter((r) => (r.held ?? 0) !== (tk ?? []).filter((t) => t.reward_id === r.id).length).map((r) => r.id);
    console.log(`rewards.held matches held tickets: ${bad.length ? "NO " + bad.join(", ") : "yes"} (${(tk ?? []).length} held)`);
    const { data: a } = await db.from("fans").select("xp, points, streak, last_quest_day").eq("id", ANA).single();
    const { data: lg } = await db.from("ledger").select("kind, delta").eq("fan_id", ANA);
    const tot = (k) => (lg ?? []).filter((l) => l.kind === k).reduce((acc, l) => acc + l.delta, 0);
    const { data: qc } = await db.from("quest_completions").select("period").eq("fan_id", ANA);
    const days = [1, 2, 3, 4, 5, 6].map((k) => dayOf(k)).filter((d) => (qc ?? []).some((x) => x.period === d)).length;
    console.log(`Ana: xp ${a?.xp} (ledger ${tot("xp")}), points ${a?.points} (ledger ${tot("points")}), streak ${a?.streak}, dailies on ${days}/6 past days, today open: ${!(qc ?? []).some((x) => x.period === TODAY)}`);
    const { data: fd } = await db.from("feed").select("kind, first_name, colour");
    const kinds = {}; for (const f of fd ?? []) kinds[f.kind] = (kinds[f.kind] ?? 0) + 1;
    console.log(`feed kinds ${JSON.stringify(kinds)}, rows without name or colour: ${(fd ?? []).filter((f) => !f.first_name || !f.colour).length}`);
    const { data: pl } = await db.from("places").select("id, map_x, map_y").eq("event_id", EVENT);
    console.log(`places ${(pl ?? []).length}, without map position: ${(pl ?? []).filter((p) => p.map_x == null || p.map_y == null).length}`);
  }
}

main().catch((e) => { console.error(e.message); process.exit(1); });
