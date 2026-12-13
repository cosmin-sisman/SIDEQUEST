import { aurora } from '@sidequest/content';
import { reportRows, type Actor, type Report } from '@sidequest/contracts';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp, type App } from './kernel';
import { createMemoryLog } from './memory-log';

// Who may open the detailed reports, what they count and what they never show.

const as = (id: string): Actor => ({ kind: 'account', id });
const [irina, ana, sonia, bea] = [as('a-irina'), as('a-ana'), as('a-sonia'), as('a-bea')];
const all = { who: 'all', part: 'all' } as const;
const real = { who: 'real', part: 'all' } as const;
const MONDAY = '2027-07-12T11:00:00+03:00';
const block = (report: Report, id: string) => report.blocks.find((b) => b.id === id)!;
const cell = (report: Report, id: string, label: string) => reportRows(block(report, id)).find((r) => r[0] === label);

let app: App;
let now: number;
beforeEach(async () => {
  now = Date.parse('2026-12-12T10:00:00Z');
  let n = 0;
  app = createApp({ log: createMemoryLog(), content: aurora, secret: 's', now: () => now, newId: () => `id-${++n}` });
});
const join = async (nickname: string): Promise<Actor> => ({ kind: 'fan', id: (await app.session.join({ kind: 'system' }, { nickname, genres: ['hiphop'], artistIds: [], isAdult: true })).fan.id });

describe('reports', () => {
  it('open only for who the super admin gave them to, at once, one report at a time', async () => {
    await expect(app.reports.fans(irina, all)).resolves.toBeDefined();
    for (const who of [ana, sonia, bea, { kind: 'organizer' } as Actor]) await expect(app.reports.fans(who, all)).rejects.toMatchObject({ code: 'forbidden' });

    await app.access.setPermission(irina, { role: 'analyst', module: 'report_fans', action: 'view', allowed: true });
    await expect(app.reports.fans(sonia, all)).resolves.toBeDefined();
    await expect(app.reports.people(sonia, all)).rejects.toMatchObject({ code: 'forbidden' });
    // Looking is not taking the data out.
    const file = { report: 'fans', block: 'segments', ...all } as const;
    await expect(app.reports.exportReport(sonia, file)).rejects.toMatchObject({ code: 'forbidden' });
    await app.access.setPermission(irina, { role: 'analyst', module: 'report_fans', action: 'export', allowed: true });
    await expect(app.reports.exportReport(sonia, file)).resolves.toMatchObject({ fileName: 'sidequest-fans-segments.csv' });

    await app.access.setPermission(irina, { role: 'analyst', module: 'report_fans', action: 'view', allowed: false });
    await expect(app.reports.fans(sonia, all)).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.access.setPermission(irina, { role: 'brand_owner', module: 'report_fans', action: 'view', allowed: true })).rejects.toMatchObject({ code: 'forbidden' });
  });

  it('leaves a line in the audit log for each fan opened and each download', async () => {
    const mara = await join('Mara');
    await app.reports.openFan(irina, { fanId: mara.id! });
    await app.reports.exportReport(irina, { report: 'people', block: 'people', ...all });
    const lines = (await app.access.audit(irina, undefined)).map((r) => [r.who, r.text]);
    expect(lines).toEqual(expect.arrayContaining([['Irina', `Opened the file of fan ${mara.id}`], ['Irina', 'Downloaded “Fans, one by one” (1 rows)']]));
  });

  it('never shows a group under 10 people, and says it left one out', async () => {
    await join('Mara');
    await join('Andrei');
    const report = await app.reports.fans(irina, real);
    expect(cell(report, 'totals', 'Fans')![1]).toBe(2);
    expect(block(report, 'came-for')).toMatchObject({ rows: [], hidden: 1 });
    await app.journey.simulateCrowd({ kind: 'organizer' }, undefined);
    for (const b of (await app.reports.fans(irina, all)).blocks) if (b.kind === 'bars') for (const row of b.rows) expect(row.value).toBeGreaterThanOrEqual(10);
  });

  it('follows one fan through what they did, at the festival time they did it', async () => {
    await app.org.setClock({ kind: 'organizer' }, { festivalTime: '2027-07-10T21:20:00+03:00', speed: 1 });
    const mara = await join('=Mara()');
    await app.campaign.startQuest(mara, { questId: 'q-pulse' });
    now += 12 * 60_000;
    const { code } = await app.checkin.station({ kind: 'staff', id: 'st-pulse' }, { stationId: 'st-pulse' });
    await app.checkin.code(mara, { code });

    const behaviour = await app.reports.behaviour(irina, real);
    expect(cell(behaviour, 'quests', 'Smoothie at Pulse')).toEqual(['Smoothie at Pulse', null, 1, 1, 100, 0, 80]);
    expect(cell(behaviour, 'totals', 'Start to finish')![1]).toBe(12);
    expect(cell(behaviour, 'hours', '21:00')![1]).toBe(4);

    const file = await app.reports.openFan(irina, { fanId: mara.id! });
    expect(file.timeline[0]).toEqual({ at: '2027-07-10T18:32:00.000Z', part: 'live', text: 'Finished “Smoothie at Pulse”', points: 80 });
    expect(file.fan).toMatchObject({ points: 80, quests: 1, parts: ['live'], simulated: false });
    // A nickname is a stranger's text: a spreadsheet must not run it.
    expect((await app.reports.exportReport(irina, { report: 'people', block: 'people', ...real })).csv).toContain(`"'=Mara()"`);
  });

  it('spreads the simulated crowd over the festival and keeps it out of the real numbers', async () => {
    await app.org.setClock({ kind: 'organizer' }, { festivalTime: MONDAY, speed: 0 });
    await app.journey.simulateCrowd({ kind: 'organizer' }, undefined);
    const behaviour = await app.reports.behaviour(irina, all);
    expect(behaviour.fans).toEqual({ counted: 60, simulated: 60 });
    expect(reportRows(block(behaviour, 'days')).length).toBeGreaterThan(5);
    const [first, last] = [Date.parse('2027-06-20T00:00:00Z'), Date.parse(MONDAY)];
    for (const fan of await app.reports.people(irina, all)) {
      expect(Date.parse(fan.lastAt!)).toBeGreaterThan(first);
      expect(Date.parse(fan.lastAt!)).toBeLessThanOrEqual(last);
    }
    expect((await app.reports.festival(irina, real)).fans.counted).toBe(0);
    expect((await app.reports.behaviour(irina, { who: 'all', part: 'after' })).blocks).toBeDefined();
  });
});
