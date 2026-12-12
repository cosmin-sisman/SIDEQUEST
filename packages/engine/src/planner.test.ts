import { describe, expect, it } from 'vitest';
import { planNow, type PlannerInput, type PlannerQuest } from './planner';

// Every expected number below is worked out by hand from specification §6.2 and §6.3:
//   slack  = start − now − walk(fan, quest) − duration − walk(quest, stage) − 10
//   score  = points × crowd multiplier × brand pace × (0.6 + 0.4 × taste) − 2 × detour
//   detour = walk(fan, quest) + walk(quest, destination) − walk(fan, destination)

const MIN = 60_000;
const NOW = Date.UTC(2026, 6, 11, 18, 20);

// Fan stands in A. The stage of the next set is zone C.
const walk = {
  A: { B: 4, C: 6, D: 3, E: 8 },
  B: { C: 5, D: 7, E: 6 },
  C: { D: 3, E: 4 },
  D: { E: 5 },
};
const densityByZone = { A: 0.6, B: 0.5, C: 0.7, D: 0.3, E: 0.9 };

const quest = (q: Partial<PlannerQuest> & Pick<PlannerQuest, 'questId' | 'zoneId'>): PlannerQuest => ({
  points: 100,
  durationMin: 5,
  tags: [],
  ...q,
});

const freeZone = quest({ questId: 'q-free-zone', zoneId: 'D', points: 50, tags: ['house'], brandId: 'b-cola' });
const burger = quest({ questId: 'q-burger', zoneId: 'B', points: 80, durationMin: 10, tags: ['rock'], brandId: 'b-burger' });
const burgerLong = quest({ questId: 'q-burger-long', zoneId: 'B', points: 60, durationMin: 20, tags: ['rock'], brandId: 'b-burger' });
const here = quest({ questId: 'q-here', zoneId: 'A', points: 30, tags: ['techno'], brandId: 'b-energy' });
const tooLong = quest({ questId: 'q-too-long', zoneId: 'D', points: 500, durationMin: 25, brandId: 'b-long' });
const full = quest({ questId: 'q-full', zoneId: 'E', points: 500, brandId: 'b-full' });

const input = (over: Partial<PlannerInput> = {}): PlannerInput => ({
  nowMs: NOW,
  fan: { zoneId: 'A', genres: ['house', 'techno'], favoriteIds: [] },
  sets: [{ setId: 's1', stageZoneId: 'C', startMs: NOW + 40 * MIN }],
  quests: [here, full, tooLong, burgerLong, burger, freeZone],
  densityByZone,
  walk,
  ...over,
});

function plan(over: Partial<PlannerInput> = {}) {
  const result = planNow(input(over));
  if (!result.ok) throw new Error(`expected a plan, got ${result.error.code}`);
  return result.plan;
}

describe('planNow', () => {
  it('returns the next set and the top three feasible quests, best score first', () => {
    const p = plan();

    expect(p.nextSet).toEqual({ setId: 's1', stageZoneId: 'C', startMs: NOW + 40 * MIN, walkMin: 6 });
    expect(p.items.map((i) => i.questId)).toEqual(['q-free-zone', 'q-burger', 'q-here']);

    // q-free-zone: zone D at 30% pays 2×; taste = |{house}| / |{house, techno}| = 0.5 → 0.8;
    // detour = 3 + 3 − 6 = 0; score = 50 × 2 × 0.8 = 80; slack = 40 − 3 − 5 − 3 − 10 = 19.
    expect(p.items[0]).toMatchObject({
      questId: 'q-free-zone',
      zoneId: 'D',
      points: 50,
      multiplier: 2,
      pointsShown: 100,
      walkMin: 3,
      slackMin: 19,
    });
    expect(p.items[0]?.score).toBeCloseTo(80, 9);

    // q-burger: 1×; taste 0 → 0.6; detour = 4 + 5 − 6 = 3; score = 80 × 0.6 − 6 = 42;
    // slack = 40 − 4 − 10 − 5 − 10 = 11.
    expect(p.items[1]).toMatchObject({ multiplier: 1, pointsShown: 80, walkMin: 4, slackMin: 11 });
    expect(p.items[1]?.score).toBeCloseTo(42, 9);

    // q-here: 1×; taste 0.5 → 0.8; detour = 0 + 6 − 6 = 0; score = 30 × 0.8 = 24;
    // slack = 40 − 0 − 5 − 6 − 10 = 19.
    expect(p.items[2]).toMatchObject({ multiplier: 1, pointsShown: 30, walkMin: 0, slackMin: 19 });
    expect(p.items[2]?.score).toBeCloseTo(24, 9);
  });

  it('never offers a quest that would make the fan miss the set', () => {
    // q-too-long: slack = 40 − 3 − 25 − 3 − 10 = −1, although its 500 points would win.
    expect(plan().items.map((i) => i.questId)).not.toContain('q-too-long');
  });

  it('keeps a quest whose slack is exactly zero', () => {
    // slack = 40 − 3 − 24 − 3 − 10 = 0
    const exact = quest({ questId: 'q-exact', zoneId: 'D', durationMin: 24 });
    const p = plan({ quests: [exact] });
    expect(p.items.map((i) => i.questId)).toEqual(['q-exact']);
    expect(p.items[0]?.slackMin).toBe(0);
  });

  it('leaves out quests in a paused zone and lists them as paused', () => {
    const p = plan();
    expect(p.items.map((i) => i.questId)).not.toContain('q-full');
    expect(p.paused).toEqual([{ questId: 'q-full', zoneId: 'E', reason: 'zone_full' }]);
  });

  it('keeps at most one quest per brand', () => {
    // q-burger-long is feasible (slack 1) and scores 60 × 0.6 − 6 = 30, above q-here's 24,
    // but q-burger of the same brand already holds a place.
    const ids = plan().items.map((i) => i.questId);
    expect(ids).toContain('q-burger');
    expect(ids).not.toContain('q-burger-long');
  });

  it('returns no more than three quests', () => {
    const quests = ['a', 'b', 'c', 'd', 'e'].map((x, i) =>
      quest({ questId: `q-${x}`, zoneId: 'A', points: 100 - i, brandId: `b-${x}` }),
    );
    expect(plan({ quests }).items.map((i) => i.questId)).toEqual(['q-a', 'q-b', 'q-c']);
  });

  it('resolves equal scores by quest id, whatever the input order', () => {
    const a = quest({ questId: 'q-a', zoneId: 'A', brandId: 'b-1' });
    const b = quest({ questId: 'q-b', zoneId: 'A', brandId: 'b-2' });
    expect(plan({ quests: [b, a] }).items.map((i) => i.questId)).toEqual(['q-a', 'q-b']);
    expect(plan({ quests: [a, b] }).items.map((i) => i.questId)).toEqual(['q-a', 'q-b']);
  });

  describe('the next set', () => {
    it('is the earliest set that starts within 120 minutes', () => {
      const p = plan({
        sets: [
          { setId: 's-late', stageZoneId: 'B', startMs: NOW + 90 * MIN },
          { setId: 's-past', stageZoneId: 'B', startMs: NOW - 5 * MIN },
          { setId: 's-soon', stageZoneId: 'C', startMs: NOW + 60 * MIN },
        ],
      });
      expect(p.nextSet?.setId).toBe('s-soon');
    });

    it('includes a set that starts in exactly 120 minutes', () => {
      const p = plan({ sets: [{ setId: 's1', stageZoneId: 'C', startMs: NOW + 120 * MIN }] });
      expect(p.nextSet?.setId).toBe('s1');
    });

    it('puts no time limit on quests when no set starts within 120 minutes', () => {
      const p = plan({ sets: [{ setId: 's1', stageZoneId: 'C', startMs: NOW + 121 * MIN }] });
      expect(p.nextSet).toBeNull();
      // q-too-long: 500 × 2 × 0.6 − 2 × (3 + 3 − 0) = 588. The destination is the fan's own zone.
      expect(p.items[0]).toMatchObject({ questId: 'q-too-long', slackMin: null });
      expect(p.items[0]?.score).toBeCloseTo(588, 9);
      // q-free-zone: 50 × 2 × 0.8 − 2 × 6 = 68.
      const free = p.items.find((i) => i.questId === 'q-free-zone');
      expect(free?.score).toBeCloseTo(68, 9);
    });
  });

  describe('the score', () => {
    // One quest in the fan's own zone: no detour, 1×, no shared genre → 100 × pace × 0.6.
    const scoreOf = (q: Partial<PlannerQuest>, favoriteIds: string[] = []) =>
      plan({
        quests: [quest({ questId: 'q', zoneId: 'A', ...q })],
        fan: { zoneId: 'A', genres: ['house', 'techno'], favoriteIds },
      }).items[0]?.score;

    it('raises a brand that is behind its visit target, up to 1.5', () => {
      expect(scoreOf({ pace: { targetVisitsSoFar: 12, actualVisits: 10 } })).toBeCloseTo(72, 9); // 1.2
      expect(scoreOf({ pace: { targetVisitsSoFar: 30, actualVisits: 10 } })).toBeCloseTo(90, 9); // 3 → 1.5
    });

    it('lowers a brand that is ahead of its target, down to 0.8', () => {
      expect(scoreOf({ pace: { targetVisitsSoFar: 5, actualVisits: 10 } })).toBeCloseTo(48, 9); // 0.5 → 0.8
    });

    it('counts zero visits as one when it works out the pace', () => {
      expect(scoreOf({ pace: { targetVisitsSoFar: 1, actualVisits: 0 } })).toBeCloseTo(60, 9); // 1 / 1
    });

    it('adds 0.5 to the taste for a favorite brand or artist, capped at 1', () => {
      expect(scoreOf({ tags: ['rock'], brandId: 'b-fav' }, ['b-fav'])).toBeCloseTo(80, 9); // 0 + 0.5 → 0.8
      expect(scoreOf({ tags: ['house'], artistId: 'a-fav' }, ['a-fav'])).toBeCloseTo(100, 9); // 0.5 + 0.5
      expect(scoreOf({ tags: ['house', 'techno'], brandId: 'b-fav' }, ['b-fav'])).toBeCloseTo(100, 9); // 1.5 → 1
    });

    it('pays single points in a zone with no density reading', () => {
      const p = plan({ quests: [quest({ questId: 'q', zoneId: 'A' })], densityByZone: {} });
      expect(p.items[0]).toMatchObject({ multiplier: 1, pointsShown: 100 });
    });
  });

  describe('the reasons', () => {
    it('gives the time, the double points and the shared genre, with their numbers', () => {
      expect(plan().items[0]?.reasons).toEqual([
        { code: 'fits_before_set', setId: 's1', walkToStageMin: 3, slackMin: 19 },
        { code: 'double_points', multiplier: 2 },
        { code: 'matches_genre', genres: ['house'] },
      ]);
    });

    it('gives only the reasons that hold for the quest', () => {
      expect(plan().items[1]?.reasons).toEqual([
        { code: 'fits_before_set', setId: 's1', walkToStageMin: 5, slackMin: 11 },
      ]);
    });

    it('names a favorite brand', () => {
      const p = plan({
        sets: [],
        quests: [quest({ questId: 'q', zoneId: 'A', brandId: 'b-fav' })],
        fan: { zoneId: 'A', genres: [], favoriteIds: ['b-fav'] },
      });
      expect(p.items[0]?.reasons).toEqual([{ code: 'favorite', id: 'b-fav' }]);
    });

    it('never gives more than three', () => {
      const p = plan({
        quests: [quest({ questId: 'q', zoneId: 'D', tags: ['house'], brandId: 'b-fav' })],
        fan: { zoneId: 'A', genres: ['house'], favoriteIds: ['b-fav'] },
      });
      expect(p.items[0]?.reasons.map((r) => r.code)).toEqual(['fits_before_set', 'double_points', 'matches_genre']);
    });

    it('falls back to the walking distance when nothing else holds', () => {
      const p = plan({ sets: [], quests: [quest({ questId: 'q', zoneId: 'B' })] });
      expect(p.items[0]?.reasons).toEqual([{ code: 'near_you', walkMin: 4 }]);
    });
  });

  it('leaves out a quest outside its time window', () => {
    const quests = [
      quest({ questId: 'q-open', zoneId: 'A', windowStartMs: NOW, windowEndMs: NOW + MIN }),
      quest({ questId: 'q-not-yet', zoneId: 'A', windowStartMs: NOW + MIN }),
      quest({ questId: 'q-over', zoneId: 'A', windowEndMs: NOW }),
    ];
    expect(plan({ quests }).items.map((i) => i.questId)).toEqual(['q-open']);
  });

  it('reads a walking time given in either direction', () => {
    const p = plan({ fan: { zoneId: 'D', genres: [], favoriteIds: [] }, quests: [quest({ questId: 'q', zoneId: 'A' })] });
    expect(p.items[0]?.walkMin).toBe(3);
  });

  it('fails, without throwing, when a walking time is missing', () => {
    const result = planNow(input({ quests: [quest({ questId: 'q', zoneId: 'Z' })] }));
    expect(result).toEqual({ ok: false, error: { code: 'unknown_walk', from: 'A', to: 'Z' } });
  });
});

describe('planNow with a copilot intent (§11.1)', () => {
  const ids = (over: Partial<PlannerInput>) => plan(over).items.map((i) => i.questId);

  it('an empty intent plans exactly as no intent', () => {
    expect(plan({ intent: {} })).toEqual(plan());
  });

  it('wants keeps the quests of a matching brand category, an artist or a quiet zone', () => {
    const quests = [here, full, tooLong, burgerLong, { ...burger, category: 'food' }, { ...freeZone, category: 'drinks' }];
    expect(ids({ quests, intent: { wants: ['food'] } })).toEqual(['q-burger']);
    expect(ids({ quests, intent: { wants: ['drink', 'food'] } })).toEqual(['q-free-zone', 'q-burger']);
    // Only zone D (30%) pays 2× now.
    expect(ids({ intent: { wants: ['quiet'] } })).toEqual(['q-free-zone']);
    expect(ids({ quests: [...quests, quest({ questId: 'q-set', zoneId: 'C', artistId: 'a1' })], intent: { wants: ['artist'] } })).toEqual(['q-set']);
  });

  it('maxWalkMin drops the quests farther away', () => {
    expect(ids({ intent: { maxWalkMin: 3 } })).toEqual(['q-free-zone', 'q-here']);
  });

  it('minutes must hold the walk, the quest, the walk on to the set and the buffer', () => {
    // q-free-zone 3 + 5 + 3 + 10 = 21, q-here 0 + 5 + 6 + 10 = 21, q-burger 4 + 10 + 5 + 10 = 29.
    expect(ids({ intent: { minutes: 25 } })).toEqual(['q-free-zone', 'q-here']);
    // Without a set: the walk and the quest only.
    expect(ids({ sets: [], intent: { minutes: 9 } })).toEqual(['q-free-zone', 'q-here']);
  });

  it('mustAttendSetId plans around that set, even past the 120-minute lookahead', () => {
    const later = { setId: 's2', stageZoneId: 'D', startMs: NOW + 150 * MIN };
    const p = plan({ sets: [input().sets[0]!, later], intent: { mustAttendSetId: 's2' } });
    expect(p.nextSet).toEqual({ ...later, walkMin: 3 });
    expect(p.items.every((i) => i.reasons[0]?.code === 'fits_before_set' && i.reasons[0].setId === 's2')).toBe(true);
  });
});
