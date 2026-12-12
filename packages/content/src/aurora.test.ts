import { Festival } from '@sidequest/contracts';
import { planNow, simulatedDensity, type PlannerQuest } from '@sidequest/engine';
import { describe, expect, it } from 'vitest';
import { asks } from './asks';
import { aurora } from './index';

const ms = (iso: string) => Date.parse(iso);
const NOW = ms(aurora.demoOpensAt); // Saturday 21:20

const stageZone = new Map(aurora.stages.map((s) => [s.id, s.zoneId]));
const zoneOfStage = (stageId: string) => {
  const zoneId = stageZone.get(stageId);
  if (!zoneId) throw new Error(`unknown stage ${stageId}`);
  return zoneId;
};

const densityAt = (nowMs: number) =>
  simulatedDensity({
    nowMs,
    baseByZone: Object.fromEntries(aurora.zones.map((z) => [z.id, z.baseRho])),
    sets: aurora.concerts.map((c) => ({
      stageZoneId: zoneOfStage(c.stageId),
      startMs: ms(c.start),
      endMs: ms(c.end),
      popularity: c.popularity,
    })),
  });

// Festival quests at a zone, as the planner takes them.
const plannerQuests: PlannerQuest[] = aurora.quests.flatMap((q) =>
  q.phase === 'festival' && q.location.kind === 'zone' && !q.whenCrowded
    ? [
        {
          questId: q.id,
          zoneId: q.location.zoneId,
          points: q.points,
          durationMin: q.durationMin,
          tags: q.tags,
          ...(q.brandId ? { brandId: q.brandId } : {}),
          ...(q.artistId ? { artistId: q.artistId } : {}),
          ...(q.window ? { windowStartMs: ms(q.window.start), windowEndMs: ms(q.window.end) } : {}),
        },
      ]
    : [],
);

// Mara (scenario D): hip-hop and house, follows Nova Kairo, schedule from step D2, in the Food court (E).
const maraSchedule = ['s-05', 's-06', 's-08', 's-09', 's-16'];
const planForMara = (densityByZone: Record<string, number>) => {
  const result = planNow({
    nowMs: NOW,
    fan: { zoneId: 'E', genres: ['hiphop', 'house'], favoriteIds: ['nova-kairo'] },
    sets: aurora.concerts
      .filter((c) => maraSchedule.includes(c.id))
      .map((c) => ({ setId: c.id, stageZoneId: zoneOfStage(c.stageId), startMs: ms(c.start) })),
    quests: plannerQuests,
    densityByZone,
    walk: aurora.walkMinutes,
  });
  if (!result.ok) throw new Error(`no plan: ${result.error.code}`);
  return result.plan;
};

describe('aurora content', () => {
  it('matches the Festival schema', () => {
    expect(Festival.safeParse(aurora).success).toBe(true);
  });

  it('has the sizes of demo scenarios §1', () => {
    expect(aurora.zones).toHaveLength(7);
    expect(aurora.stages).toHaveLength(3);
    expect(aurora.stations).toHaveLength(7);
    expect(aurora.brands).toHaveLength(4);
    expect(aurora.concerts).toHaveLength(16);
    expect(aurora.concerts.filter((c) => c.start.startsWith('2027-07-10'))).toHaveLength(10);
    // 11 at the stands and stages, 11 in the app (the journey), 16 that use the phone, the city and
    // the camera, 6 that open when a zone is full.
    expect(aurora.quests).toHaveLength(44);
    expect(aurora.quests.filter((q) => q.whenCrowded)).toHaveLength(6);
    expect(aurora.rewards).toHaveLength(6);
    expect(aurora.chains).toHaveLength(4);
  });

  it('links only to ids that exist, with unique ids per kind', () => {
    const ids = <T extends { id: string }>(xs: T[]) => new Set(xs.map((x) => x.id));
    const zones = ids(aurora.zones);
    const stages = ids(aurora.stages);
    const stations = ids(aurora.stations);
    const brands = ids(aurora.brands);
    const artists = ids(aurora.artists);
    const rewards = ids(aurora.rewards);
    const chains = ids(aurora.chains);
    for (const kind of [aurora.zones, aurora.stages, aurora.stations, aurora.brands, aurora.artists, aurora.concerts, aurora.quests, aurora.rewards, aurora.chains]) {
      expect(ids(kind as { id: string }[]).size).toBe(kind.length);
    }
    const missing: string[] = [];
    const need = (set: Set<string>, id: string | null, what: string) => {
      if (id !== null && !set.has(id)) missing.push(`${what} ${id}`);
    };
    aurora.stages.forEach((s) => need(zones, s.zoneId, 'zone'));
    aurora.stations.forEach((s) => (need(zones, s.zoneId, 'zone'), need(brands, s.brandId, 'brand')));
    aurora.concerts.forEach((c) => (need(artists, c.artistId, 'artist'), need(stages, c.stageId, 'stage')));
    aurora.rewards.forEach((r) => need(brands, r.brandId, 'brand'));
    aurora.chains.forEach((c) => need(rewards, c.rewardId, 'reward'));
    aurora.quests.forEach((q) => {
      need(brands, q.brandId, 'brand');
      need(artists, q.artistId, 'artist');
      need(stations, q.stationId, 'station');
      need(chains, q.chainId, 'chain');
      need(rewards, q.rewardId, 'reward');
      if (q.location.kind === 'zone') need(zones, q.location.zoneId, 'zone');
    });
    expect(missing).toEqual([]);
  });

  it('has a full, symmetric walk matrix', () => {
    for (const a of aurora.zones) {
      for (const b of aurora.zones) {
        expect(aurora.walkMinutes[a.id]?.[b.id], `${a.id}→${b.id}`).toBe(aurora.walkMinutes[b.id]?.[a.id]);
        expect(aurora.walkMinutes[a.id]?.[b.id]).toBeTypeOf('number');
      }
    }
  });

  it('gives the simulated density of scenario B9 at Saturday 21:20', () => {
    const d = densityAt(NOW);
    expect(d.F).toBeCloseTo(0.55, 9); // Ostra plays
    expect(d.G).toBeCloseTo(0.41, 9); // Vela starts in 10 minutes
    expect(d).toMatchObject({ A: 0.3, B: 0.35, C: 0.3, D: 0.3, E: 0.35 });
  });

  it('shows Mara the "Now" table of scenario D6', () => {
    const plan = planForMara(densityAt(NOW));
    expect(plan.nextSet?.setId).toBe('s-08'); // Nova Kairo, 22:00
    expect(plan.nextSet?.walkMin).toBe(4);
    expect(plan.items.map(({ questId, pointsShown, walkMin, slackMin }) => ({ questId, pointsShown, walkMin, slackMin }))).toEqual([
      { questId: 'q-pulse', pointsShown: 80, walkMin: 2, slackMin: 19 },
      { questId: 'q-ostra-set', pointsShown: 120, walkMin: 6, slackMin: 1 },
      { questId: 'q-taco', pointsShown: 80, walkMin: 3, slackMin: 14 },
    ]);
  });

  it('pauses Taco and brings in Volta when the organizer fills zone B (scenario D7)', () => {
    const plan = planForMara({ ...densityAt(NOW), B: 0.95 });
    expect(plan.paused.map((p) => p.questId)).toEqual(['q-taco']);
    expect(plan.items.map((i) => [i.questId, i.pointsShown])).toEqual([
      ['q-pulse', 80],
      ['q-ostra-set', 120],
      ['q-volta-charge', 60],
    ]);
  });
});

describe('the schematic map (demo scenarios §1.3)', () => {
  it('places every zone on the 1000 × 760 canvas, with D where the document draws it', () => {
    for (const zone of aurora.zones) {
      expect(zone.x, zone.id).toBeGreaterThanOrEqual(0);
      expect(zone.x, zone.id).toBeLessThanOrEqual(1000);
      expect(zone.y, zone.id).toBeGreaterThanOrEqual(0);
      expect(zone.y, zone.id).toBeLessThanOrEqual(760);
    }
    expect(aurora.zones.find((z) => z.id === 'D')).toMatchObject({ x: 630, y: 266 });
  });

  it('draws each alley once, between two zones that have a walking time', () => {
    const alleys = aurora.alleys ?? [];
    expect(alleys).toHaveLength(11);
    const pairs = alleys.map(({ from, to }) => [from, to].sort().join('-'));
    expect(new Set(pairs).size).toBe(pairs.length);
    for (const { from, to } of alleys) {
      expect(aurora.walkMinutes[from]?.[to], `${from}-${to}`).toBeGreaterThan(0);
      expect(aurora.walkMinutes[to]?.[from], `${to}-${from}`).toBe(aurora.walkMinutes[from]?.[to]);
    }
  });

  it('connects every zone through the alleys', () => {
    const seen = new Set(['A']);
    for (let grew = true; grew; ) {
      grew = false;
      for (const { from, to } of aurora.alleys ?? []) {
        if (seen.has(from) !== seen.has(to)) {
          seen.add(from).add(to);
          grew = true;
        }
      }
    }
    expect([...seen].sort()).toEqual(aurora.zones.map((z) => z.id).sort());
  });

  it('still parses as a Festival', () => {
    expect(Festival.safeParse(aurora).success).toBe(true);
  });
});

it('every phrase a fan might say belongs to a quest that exists', () => {
  const ids = new Set(aurora.quests.map((q) => q.id));
  expect(Object.keys(asks).filter((id) => !ids.has(id))).toEqual([]);
  expect(aurora.quests.filter((q) => !q.asks).map((q) => q.id)).toEqual([]);
});
