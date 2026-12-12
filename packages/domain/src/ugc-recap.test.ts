import type { Actor, StoredEvent } from '@sidequest/contracts';
import { aurora } from '@sidequest/content';
import { describe, expect, it } from 'vitest';
import { createApp } from './kernel';
import { createMemoryLog } from './memory-log';
import { MAX_MOMENTS, pick, TAGLINE } from './ugc-recap';

const REAL_START = Date.parse('2026-12-12T15:00:00Z');
const organizer: Actor = { kind: 'organizer' };
const ostra: Actor = { kind: 'artist', id: 'ostra' };

type Moment = {
  id: string;
  questId: string;
  minute: number;
  kind?: 'photo' | 'clip';
  consent: { artist: boolean; festival: boolean };
  decision?: 'approved' | 'rejected';
  withdrawn?: true;
};

/** The festival clock opens at Saturday 21:20 at REAL_START; minute n of a moment is 21:20 + n. */
function seeded(moments: Moment[]): StoredEvent[] {
  let seq = 0;
  const e = (type: string, minute: number, payload: Record<string, unknown>): StoredEvent => ({
    seq: ++seq,
    at: new Date(REAL_START + minute * 60_000).toISOString(),
    type,
    actor: { kind: 'system' },
    payload,
  });
  return [
    e('clock_set', 0, { festivalTime: aurora.demoOpensAt, speed: 1 }),
    ...moments.flatMap((m) => {
      const stationId = aurora.quests.find((q) => q.id === m.questId)?.stationId ?? null;
      const submitted = e('ugc_submitted', m.minute, {
        submissionId: m.id,
        fanId: `fan-${m.id}`,
        questId: m.questId,
        kind: m.kind ?? 'clip',
        mediaId: `media-${m.id}`,
        durationSec: 8,
        consent: m.consent,
        anchor: { stationId, checkinSeq: null },
      });
      const moderated = m.decision ? [e('ugc_moderated', m.minute + 1, { submissionId: m.id, decision: m.decision, reason: null })] : [];
      const withdrawn = m.withdrawn ? [e('ugc_withdrawn', m.minute + 2, { submissionId: m.id, fanId: `fan-${m.id}` })] : [];
      return [submitted, ...moderated, ...withdrawn];
    }),
  ];
}

function makeApp(moments: Moment[]) {
  let id = 0;
  return createApp({ log: createMemoryLog(seeded(moments)), content: aurora, secret: 's', now: () => REAL_START + 60 * 60_000, newId: () => `id-${++id}` });
}

const both = { artist: true, festival: true };
const FIXTURE: Moment[] = [
  { id: 'm-late', questId: 'q-ugc-ostra', minute: 30, consent: both, decision: 'approved' },
  { id: 'm-early', questId: 'q-ugc-ostra', minute: 5, kind: 'photo', consent: both, decision: 'approved' },
  { id: 'm-festival-only', questId: 'q-ugc-ostra', minute: 10, consent: { artist: false, festival: true }, decision: 'approved' },
  { id: 'm-artist-only', questId: 'q-ugc-ostra', minute: 12, consent: { artist: true, festival: false }, decision: 'approved' },
  { id: 'm-pending', questId: 'q-ugc-ostra', minute: 14, consent: both },
  { id: 'm-rejected', questId: 'q-ugc-ostra', minute: 16, consent: both, decision: 'rejected' },
  { id: 'm-brand', questId: 'q-ugc-volta', minute: 20, consent: both, decision: 'approved' },
  { id: 'm-withdrawn', questId: 'q-ugc-ostra', minute: 22, consent: both, decision: 'approved', withdrawn: true },
];

describe('recaps from fans moments', () => {
  // Every case reads lane B's ugc.moments: approved, consented, not withdrawn.
  it("the artist recap has only approved moments of the artist's quests with consent for the artist", async () => {
    const recap = await makeApp(FIXTURE).fanRecap.artistFanRecap(ostra, { artistId: 'ostra' });
    expect(recap.moments.map((m) => m.submissionId)).toEqual(['m-early', 'm-artist-only', 'm-late']);
    expect(recap.moments.map((m) => m.submissionId)).not.toContain('m-festival-only');
    expect(recap).toMatchObject({ audience: 'artist', artistId: 'ostra', title: "Ostra: your fans' night", tagline: TAGLINE, shared: 3, aiEdited: false, titleCard: null });
  });

  it('the festival recap has approved moments with consent for the festival, from any quest', async () => {
    const recap = await makeApp(FIXTURE).fanRecap.festivalFanRecap(organizer, undefined);
    expect(recap.moments.map((m) => m.submissionId)).toEqual(['m-early', 'm-festival-only', 'm-brand', 'm-late']);
    expect(recap.title).toBe('Aurora 2027, by its fans');
  });

  it('captions say what, where and when, in festival time', async () => {
    const recap = await makeApp(FIXTURE).fanRecap.festivalFanRecap(organizer, undefined);
    const byId = Object.fromEntries(recap.moments.map((m) => [m.submissionId, m]));
    expect(byId['m-early']!.caption).toBe('Photo from Forest Stage, 21:25');
    expect(byId['m-brand']).toMatchObject({ stageZoneId: 'C', caption: 'Clip from Main Stage, 21:40' });
  });

  it('no shared moments gives an empty recap', async () => {
    const recap = await makeApp([]).fanRecap.artistFanRecap(ostra, { artistId: 'ostra' });
    expect(recap).toMatchObject({ moments: [], shared: 0 });
  });

  it('an artist reads only its own recap and only the organizer reads the festival one', async () => {
    const app = makeApp(FIXTURE);
    await expect(app.fanRecap.artistFanRecap({ kind: 'artist', id: 'vela' }, { artistId: 'ostra' })).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.fanRecap.festivalFanRecap(ostra, undefined)).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.fanRecap.artistFanRecap(organizer, { artistId: 'ostra' })).resolves.toMatchObject({ shared: 3 });
  });

  it('a long night keeps 8 moments spread over it, first and last included', () => {
    const night = Array.from({ length: 20 }, (_, i) => i);
    const picked = pick(night);
    expect(picked).toHaveLength(MAX_MOMENTS);
    expect(picked[0]).toBe(0);
    expect(picked.at(-1)).toBe(19);
    expect(picked).toEqual([...picked].sort((a, b) => a - b));
  });
});
