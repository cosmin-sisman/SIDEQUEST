/**
 * The demo crowd: simulated fans with a plausible road behind them, so the organizer's screens have
 * something to show. Every one is recorded in `crowd_simulated`, and the screens say "simulated".
 */
import { MOOD_WORDS, type Actor, type Festival, type JourneyPhase, type MoodWord } from '@sidequest/contracts';
import { newEvent, type NewEvent } from './kernel';

const NAMES = ['Ana', 'Radu', 'Ioana', 'Matei', 'Sofia', 'Luca', 'Maria', 'Andrei', 'Elena', 'David', 'Irina', 'Tudor', 'Alma', 'Filip', 'Nora', 'Victor', 'Eva', 'Stefan', 'Clara', 'Paul'];
const CREWS = ['The Late Bus', 'Front Left', 'Lost Tent', 'Plan B', 'Third Encore', 'Half Past Nine'];
const SIZE = 60;

/** Small seeded generator: the same crowd every time, so the demo's numbers can be rehearsed. */
function random(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Where a simulated fan checks in: one station each, so nobody looks like a cheater. */
const VISITS = [
  { questId: 'q-pulse', stationId: 'st-pulse', zoneId: 'D', points: 40, multiplier: 2, weight: 5 },
  { questId: 'q-ostra-set', stationId: 'st-padure', zoneId: 'F', points: 120, multiplier: 1, weight: 4 },
  { questId: 'q-volta-charge', stationId: 'st-volta', zoneId: 'C', points: 30, multiplier: 1, weight: 3 },
  { questId: 'q-taco', stationId: 'st-taco', zoneId: 'B', points: 40, multiplier: 2, weight: 3 },
  { questId: 'q-sonic', stationId: 'st-sonic', zoneId: 'F', points: 50, multiplier: 1, weight: 2 },
] as const;

export const PARTS: readonly JourneyPhase[] = ['before', 'live', 'after'];

/** The crowd's whole road, part by part. The same every time: a log holds one crowd at most. */
export function crowdEvents(content: Festival): { parts: Record<JourneyPhase, NewEvent[]>; fanIds: string[] } {
  const next = random(2027);
  const pick = <T>(list: readonly T[]): T => list[Math.floor(next() * list.length)]!;
  const genres = [...new Set(content.artists.flatMap((a) => a.genres))];
  const zones = content.zones.map((z) => z.id);
  const visits = VISITS.flatMap((v) => Array<(typeof VISITS)[number]>(v.weight).fill(v));
  const fanIds = Array.from({ length: SIZE }, (_, i) => `sim-${i + 1}`);
  // Marked first, so no reader ever counts them as real.
  const mark = (part: JourneyPhase) => newEvent('crowd_simulated', { kind: 'system' }, { fanIds, part });
  const before: NewEvent[] = [mark('before')];
  const live: NewEvent[] = [mark('live')];
  const after: NewEvent[] = [mark('after')];

  fanIds.forEach((fanId, i) =>
    before.push(newEvent('fan_joined', { kind: 'fan', id: fanId }, { fanId, nickname: NAMES[i % NAMES.length]!, tokenHash: `simulated:${fanId}` })),
  );

  // Crews of three to five, from the first fans.
  let at = 0;
  CREWS.forEach((name, i) => {
    const members = fanIds.slice(at, at + 3 + (i % 3));
    at += members.length;
    const crewId = `sim-crew-${i + 1}`;
    before.push(newEvent('crew_created', { kind: 'fan', id: members[0]! }, { crewId, code: `SM${String.fromCharCode(65 + i)}${String.fromCharCode(75 + i)}`, name, fanId: members[0]! }));
    for (const fanId of members.slice(1)) before.push(newEvent('crew_joined', { kind: 'fan', id: fanId }, { crewId, fanId }));
  });

  // People who met: the last twelve fans, two by two, spread over the evening.
  const meet = (i: number) => {
    const [a, b] = [fanIds[i]!, fanIds[i + 1]!];
    const pairId = `sim-pair-${i}`;
    live.push(
      newEvent('mates_paired', { kind: 'system' }, { pairId, a: { fanId: a, code: '234' }, b: { fanId: b, nickname: NAMES[(i + 1) % NAMES.length]!, code: '567' }, shared: [], zoneId: 'D', icebreaker: '-' }),
      newEvent('mates_met', { kind: 'fan', id: a }, { pairId }),
    );
    if (i % 4 === 0) after.push(newEvent('mate_kept', { kind: 'fan', id: a }, { pairId, fanId: a }), newEvent('mate_kept', { kind: 'fan', id: b }, { pairId, fanId: b }));
  };

  fanIds.forEach((fanId, i) => {
    const actor: Actor = { kind: 'fan', id: fanId };
    const tastes = [...new Set([pick(genres), pick(genres), ...(next() < 0.4 ? ['hiphop'] : [])])];
    const follows = content.artists.filter((a) => a.genres.some((g) => tastes.includes(g)) && next() < 0.35).map((a) => a.id);
    const zoneId = pick(zones);
    before.push(
      newEvent('fan_tastes_set', actor, { fanId, genres: tastes, artistIds: follows, isAdult: true }),
      newEvent('fan_zone_set', actor, { fanId, zoneId, source: 'manual' }),
    );
    const concertIds = content.concerts.filter((c) => follows.includes(c.artistId) || next() < c.popularity * 0.35).map((c) => c.id);
    before.push(newEvent('schedule_set', actor, { fanId, concertIds }));

    // Before: three songs without a name. Ostra does well with people who did not pick her genres.
    const unknown = content.artists.filter((a) => !follows.includes(a.id));
    const heard = new Set([...(next() < 0.6 ? ['ostra'] : []), pick(unknown).id, pick(unknown).id, pick(unknown).id].slice(0, 3));
    for (const artistId of heard) before.push(newEvent('blind_rated', actor, { fanId, artistId, liked: next() < (artistId === 'ostra' ? 0.8 : 0.45) }));
    if (heard.size === 3) before.push(newEvent('quest_completed', actor, { fanId, questId: 'q-blind', method: 'self', pointsAwarded: 40 }));
    if (next() < 0.3) {
      before.push(newEvent('checkin_recorded', actor, { fanId, questId: 'q-volta-store', stationId: 'st-volta-store', zoneId: null, method: 'qr', pointsAwarded: 50, multiplier: 1, fraudFlag: null }));
    }

    // Live: most of them did one quest at a stand or a stage.
    if (next() < 0.8) {
      const v = pick(visits);
      if (v.questId === 'q-ostra-set') live.push(newEvent('quests_shown', actor, { fanId, questIds: [v.questId], surface: 'now' }));
      live.push(
        newEvent('quest_started', actor, { fanId, questId: v.questId, holdUntil: content.demoOpensAt, pointsShown: v.points * v.multiplier, fromZoneId: zoneId, waveId: null }),
        newEvent('checkin_recorded', actor, { fanId, questId: v.questId, stationId: v.stationId, zoneId: v.zoneId, method: 'qr', pointsAwarded: v.points * v.multiplier, multiplier: v.multiplier, fraudFlag: null }),
      );
    }

    if (i % 10 === 5) meet(SIZE - 12 + 2 * Math.floor(i / 10));

    // After: how it felt and where they go next.
    const words = [...new Set<MoodWord>([next() < 0.45 ? 'together' : pick(MOOD_WORDS), pick(MOOD_WORDS)])];
    if (next() < 0.75) after.push(newEvent('mood_shared', actor, { fanId, words }));
    if (next() < 0.6 && content.chapters?.length) after.push(newEvent('chapter_picked', actor, { fanId, chapterId: pick(content.chapters).id }));
  });

  return { parts: { before, live, after }, fanIds };
}
