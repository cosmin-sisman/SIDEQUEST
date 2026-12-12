/**
 * The crowd simulator (specification §7.3, F12): one festival evening as seeded agents on a
 * 1-minute step, run without and with notification waves (§10.7). Pure and deterministic: the
 * same input and seed give the same numbers. Everything it returns is a SIMULATION, not a
 * measurement; the assumptions below are shown next to the numbers.
 *
 *   population  each agent has 1–3 genres and picks 4–6 sets by taste and popularity; a share
 *               `adoption` has the app
 *   movement    an agent walks (walk matrix) to the stage of its best set that is about to start
 *               or playing; between sets it hangs out in a zone chosen by attractiveness and
 *               closeness, and visits the brand stand there with `standVisitChance`
 *   waves       (nudge run only) every `waveEveryMin`, each quest whose zone is not over 85%
 *               notifies ceil(places / start rate) app users, crowded zones first, only those
 *               the planner (§6) says can do it before their next set; the first start rate is
 *               assumed (0.30), later ones are measured; a notified agent follows with
 *               `compliance` c, walks there, does the quest and stays in that zone
 *   density     ρ(zone) = agents in the zone × (attendance / agents) / capacity
 */
import { planNow, type PlannerQuest, type PlannerSet, type WalkMatrix } from './planner';

export const CROWD_SIM = {
  agents: 2000,
  attendance: 5000,
  adoption: 0.3,
  firstWaveStartRate: 0.3,
  minStartRate: 0.1,
  placesPerWave: 3,
  waveEveryMin: 3,
  maxNotificationsPerFan: 4,
  setsMin: 4,
  setsMax: 6,
  offTasteWeight: 0.15,
  standVisitChance: 0.3,
  crowdedRho: 0.85,
  /** Nobody new walks into a zone already at this density (people avoid a packed area). */
  fullRho: 1,
  /** Hangout choice: attractiveness / (1 + walk minutes / this). */
  walkScaleMin: 10,
  newFanMinMinutes: 15,
} as const;

export interface SimZone {
  id: string;
  capacity: number;
  /** How much agents like to hang out here between sets; 0 = nobody does. */
  hangout: number;
}

export interface SimSet {
  setId: string;
  artistId: string;
  genres: readonly string[];
  stageZoneId: string;
  startMs: number;
  endMs: number;
  popularity: number;
}

export interface CrowdSimInput {
  seed: number;
  startMs: number;
  endMs: number;
  zones: readonly SimZone[];
  walk: WalkMatrix;
  sets: readonly SimSet[];
  /** The quests waves can invite to (zone quests). */
  quests: readonly PlannerQuest[];
  /** Brand stands an agent can walk up to while hanging out. */
  stands: readonly { zoneId: string; brandId: string }[];
  /** "New fans" are counted for this artist among agents without this genre (§10.1). */
  focus: { artistId: string; genre: string };
  nudges: boolean;
  /** c: the share of notified agents who change their route. */
  compliance: number;
  agents?: number;
  attendance?: number;
  adoption?: number;
}

/** Counts are people (agents × attendance / agents), rounded. */
export interface CrowdSimResult {
  /** People × brands visited at least once (walk-ups and quests). */
  brandVisits: number;
  visitsByBrand: Record<string, number>;
  /** The highest ρ any zone reached, and where. */
  peak: { zoneId: string; rho: number };
  minutesOver85ByZone: Record<string, number>;
  newFans: number;
  notified: number;
  started: number;
}

const MS_PER_MIN = 60_000;

/** mulberry32: a small seeded PRNG, enough for a simulation. */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickWeighted<T>(items: readonly T[], weight: (item: T) => number, r: number): T {
  const total = items.reduce((sum, item) => sum + weight(item), 0);
  let x = r * total;
  for (const item of items) {
    x -= weight(item);
    if (x < 0) return item;
  }
  return items[items.length - 1]!;
}

interface Agent {
  genres: Set<string>;
  sets: SimSet[];
  app: boolean;
  zone: string;
  dest: string | null;
  arriveAt: number;
  hangout: string | null;
  standOnArrival: boolean;
  quest: PlannerQuest | null;
  busyUntil: number;
  brands: Set<string>;
  questsDone: Set<string>;
  notifiedFor: Set<string>;
  notifications: number;
  focusQuestAt: number | null;
  focusMinutes: number;
  rand: () => number;
}

export function simulateEvening(input: CrowdSimInput): CrowdSimResult {
  const o = CROWD_SIM;
  const agentCount = input.agents ?? o.agents;
  const scale = (input.attendance ?? o.attendance) / agentCount;
  const adoption = input.adoption ?? o.adoption;
  const walk = (from: string, to: string) => input.walk[from]?.[to] ?? input.walk[to]?.[from] ?? 0;
  const capacity = new Map(input.zones.map((z) => [z.id, z.capacity]));
  const hangouts = input.zones.filter((z) => z.hangout > 0);
  const genrePool = input.sets.flatMap((s) => s.genres);
  const distinctGenres = new Set(genrePool).size;
  const focusSets = input.sets.filter((s) => s.artistId === input.focus.artistId);
  const minutes = Math.round((input.endMs - input.startMs) / MS_PER_MIN);

  // The population depends on the seed only, so both runs share it.
  const born = rng(input.seed);
  const agents: Agent[] = [];
  for (let i = 0; i < agentCount; i++) {
    const genres = new Set<string>();
    const want = Math.min(1 + Math.floor(born() * 3), distinctGenres);
    while (genres.size < want) genres.add(genrePool[Math.floor(born() * genrePool.length)]!);
    const ranked = input.sets
      .map((set) => ({
        set,
        score: (set.genres.some((g) => genres.has(g)) ? 1 : o.offTasteWeight) * set.popularity * (0.5 + born()),
      }))
      .sort((a, b) => b.score - a.score);
    const count = o.setsMin + Math.floor(born() * (o.setsMax - o.setsMin + 1));
    agents.push({
      genres,
      sets: ranked.slice(0, count).map((r) => r.set),
      app: born() < adoption,
      zone: pickWeighted(input.zones, (z) => z.capacity, born()).id,
      dest: null,
      arriveAt: 0,
      hangout: null,
      standOnArrival: false,
      quest: null,
      busyUntil: 0,
      brands: new Set(),
      questsDone: new Set(),
      notifiedFor: new Set(),
      notifications: 0,
      focusQuestAt: null,
      focusMinutes: 0,
      rand: rng(input.seed * 7919 + i),
    });
  }

  const waves = rng(input.seed ^ 0x5eed);
  const waveStats = new Map(input.quests.map((q) => [q.questId, { notified: 0, started: 0 }]));
  const minutesOver85ByZone: Record<string, number> = Object.fromEntries(input.zones.map((z) => [z.id, 0]));
  const peak = { zoneId: input.zones[0]!.id, rho: 0 };
  let notified = 0;
  let started = 0;

  // Decisions read `seen`: the density with everyone already walking there counted in, so agents
  // deciding in the same minute don't all pile into the same zone. Metrics read `rho`.
  const incoming = new Map<string, number>();
  let seen: Record<string, number> = {};

  /** Start walking; arrival (and what happens there) is handled on the arrival minute, even for 0 minutes. */
  const goTo = (agent: Agent, zone: string, t: number) => {
    agent.dest = zone;
    agent.arriveAt = t + walk(agent.zone, zone);
    incoming.set(zone, (incoming.get(zone) ?? 0) + 1);
    seen[zone] = (seen[zone] ?? 0) + scale / (capacity.get(zone) ?? 1);
  };
  /** The planner's first pick among `quests` for this agent now, or null (paused, no time before the next set). */
  const plan = (agent: Agent, quests: readonly PlannerQuest[], nowMs: number, rho: Record<string, number>) => {
    if (quests.length === 0) return null;
    const result = planNow({
      nowMs,
      fan: { zoneId: agent.zone, genres: [...agent.genres], favoriteIds: [] },
      sets: agent.sets.map((s): PlannerSet => ({ setId: s.setId, stageZoneId: s.stageZoneId, startMs: s.startMs })),
      quests,
      densityByZone: rho,
      walk: input.walk,
    });
    const first = result.ok ? result.plan.items[0] : undefined;
    return first ? (quests.find((q) => q.questId === first.questId) ?? null) : null;
  };
  /** Walk to the quest, do it on arrival, then hang out in that zone. */
  const startQuest = (agent: Agent, quest: PlannerQuest, t: number) => {
    agent.quest = quest;
    agent.hangout = quest.zoneId;
    agent.standOnArrival = false;
    goTo(agent, quest.zoneId, t);
  };
  const activeSet = (agent: Agent, nowMs: number, rho: Record<string, number>) =>
    agent.sets.find(
      (s) =>
        nowMs < s.endMs &&
        nowMs >= s.startMs - walk(agent.zone, s.stageZoneId) * MS_PER_MIN &&
        (agent.zone === s.stageZoneId || (rho[s.stageZoneId] ?? 0) < o.fullRho),
    );

  for (let t = 0; t < minutes; t++) {
    const nowMs = input.startMs + t * MS_PER_MIN;

    // Density from where the agents are now (walkers count in the zone they left).
    const counts = new Map<string, number>();
    for (const agent of agents) counts.set(agent.zone, (counts.get(agent.zone) ?? 0) + 1);
    const rho: Record<string, number> = {};
    for (const zone of input.zones) {
      const value = ((counts.get(zone.id) ?? 0) * scale) / zone.capacity;
      rho[zone.id] = value;
      if (value > o.crowdedRho) minutesOver85ByZone[zone.id]! += 1;
      if (value > peak.rho) Object.assign(peak, { zoneId: zone.id, rho: value });
    }
    seen = Object.fromEntries(
      input.zones.map((z) => [z.id, (((counts.get(z.id) ?? 0) + (incoming.get(z.id) ?? 0)) * scale) / z.capacity]),
    );

    const open = input.quests.filter(
      (q) =>
        (q.windowStartMs === undefined || nowMs >= q.windowStartMs) && (q.windowEndMs === undefined || nowMs < q.windowEndMs),
    );

    if (input.nudges && t % o.waveEveryMin === 0) {
      // Free app users, crowded zones first (§10.7 "întâi cei din zone aglomerate").
      const pool = agents
        .filter((a) => a.app && a.dest === null && a.busyUntil <= t && a.notifications < o.maxNotificationsPerFan && !activeSet(a, nowMs, seen))
        .sort((a, b) => (rho[b.zone] ?? 0) - (rho[a.zone] ?? 0));
      for (const quest of open) {
        if ((seen[quest.zoneId] ?? 0) > o.crowdedRho) continue;
        const stats = waveStats.get(quest.questId)!;
        const rate = stats.notified === 0 ? o.firstWaveStartRate : Math.max(o.minStartRate, stats.started / stats.notified);
        let toNotify = Math.ceil(o.placesPerWave / rate);
        for (const agent of pool) {
          if (toNotify === 0) break;
          if (agent.dest !== null || agent.notifications >= o.maxNotificationsPerFan) continue;
          if (agent.notifiedFor.has(quest.questId) || agent.questsDone.has(quest.questId)) continue;
          if (!plan(agent, [quest], nowMs, seen)) continue;
          toNotify--;
          agent.notifications++;
          agent.notifiedFor.add(quest.questId);
          stats.notified++;
          notified++;
          if (waves() < input.compliance) {
            stats.started++;
            started++;
            startQuest(agent, quest, t);
          }
        }
      }
    }

    for (const agent of agents) {
      if (agent.dest !== null) {
        if (agent.arriveAt > t) continue;
        incoming.set(agent.dest, (incoming.get(agent.dest) ?? 1) - 1);
        agent.zone = agent.dest;
        agent.dest = null;
        if (agent.quest) {
          const quest = agent.quest;
          agent.quest = null;
          agent.questsDone.add(quest.questId);
          if (quest.brandId) agent.brands.add(quest.brandId);
          agent.busyUntil = t + quest.durationMin;
          agent.hangout = null;
          if (focusSets.some((s) => s.stageZoneId === quest.zoneId)) agent.focusQuestAt ??= t;
        } else if (agent.standOnArrival) {
          agent.standOnArrival = false;
          const stand = input.stands.find((s) => s.zoneId === agent.zone);
          if (stand) agent.brands.add(stand.brandId);
        }
      }

      if (agent.focusQuestAt !== null && t >= agent.focusQuestAt) {
        if (focusSets.some((s) => s.stageZoneId === agent.zone && nowMs >= s.startMs && nowMs < s.endMs)) agent.focusMinutes++;
      }

      if (agent.busyUntil > t) continue;
      const set = activeSet(agent, nowMs, seen);
      if (set) {
        agent.hangout = null;
        if (agent.zone !== set.stageZoneId) goTo(agent, set.stageZoneId, t);
        continue;
      }
      if (agent.hangout === null) {
        // The everyday nudge (§7.3): an app user who opens Now follows it with c: its first pick,
        // or at least away from zones it shows as over 85%. Everyone else sees no density and only
        // stops at a physically full zone (fullRho).
        const follows = input.nudges && agent.app && agent.rand() < input.compliance;
        if (follows) {
          const pick = plan(
            agent,
            open.filter((q) => !agent.questsDone.has(q.questId)),
            nowMs,
            seen,
          );
          if (pick) {
            startQuest(agent, pick, t);
            continue;
          }
        }
        const here = agent.zone;
        const limit = follows ? o.crowdedRho : o.fullRho;
        const weight = (z: SimZone) =>
          (seen[z.id] ?? 0) >= limit && !(z.id === here && !follows) ? 0 : z.hangout / (1 + walk(here, z.id) / o.walkScaleMin);
        const r = agent.rand();
        agent.hangout = hangouts.some((z) => weight(z) > 0) ? pickWeighted(hangouts, weight, r).id : here;
        agent.standOnArrival = agent.rand() < o.standVisitChance;
        goTo(agent, agent.hangout, t);
      }
    }
  }

  // Counts are reported in people: each agent stands for `scale` festival-goers.
  const people = (n: number) => Math.round(n * scale);
  const visitsByBrand: Record<string, number> = {};
  for (const agent of agents) for (const brand of agent.brands) visitsByBrand[brand] = (visitsByBrand[brand] ?? 0) + 1;
  for (const brand of Object.keys(visitsByBrand)) visitsByBrand[brand] = people(visitsByBrand[brand]!);
  const newFans = agents.filter(
    (a) =>
      !a.genres.has(input.focus.genre) &&
      !a.sets.some((s) => s.artistId === input.focus.artistId) &&
      a.focusQuestAt !== null &&
      a.focusMinutes >= o.newFanMinMinutes,
  ).length;

  return {
    brandVisits: Object.values(visitsByBrand).reduce((sum, n) => sum + n, 0),
    visitsByBrand,
    peak: { zoneId: peak.zoneId, rho: Math.round(peak.rho * 100) / 100 },
    minutesOver85ByZone,
    newFans: people(newFans),
    notified: people(notified),
    started: people(started),
  };
}
