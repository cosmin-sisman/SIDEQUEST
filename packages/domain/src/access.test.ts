import { aurora } from '@sidequest/content';
import type { Actor } from '@sidequest/contracts';
import { beforeEach, describe, expect, it } from 'vitest';
import { CALLS } from './access-rules';
import { createApp, type App } from './kernel';
import { createMemoryLog } from './memory-log';
import { slices } from './state';

const as = (id: string): Actor => ({ kind: 'account', id });
const [irina, dan, teo, ana, luca, mihai, sonia, pavel, bea, nico, vlad, ostra, kim, horia] = [
  'a-irina', 'a-dan', 'a-teo', 'a-ana', 'a-luca', 'a-mihai', 'a-sonia', 'a-pavel', 'a-bea', 'a-nico', 'a-vlad', 'a-ostra', 'a-kim', 'a-horia',
].map(as) as [Actor, Actor, Actor, Actor, Actor, Actor, Actor, Actor, Actor, Actor, Actor, Actor, Actor, Actor];
const refused = (code = 'forbidden') => ({ code });

let app: App;
let now: number;
beforeEach(() => {
  now = Date.parse('2026-12-12T10:00:00Z');
  let n = 0;
  app = createApp({ log: createMemoryLog(), content: aurora, secret: 'test-secret-test-secret', now: () => now, newId: () => `00000000-0000-4000-8000-${String(++n).padStart(12, '0')}` });
});

const invite = (who: Actor, role: 'brand_editor' | 'moderator' | 'super_admin', scopeIds?: string[]) =>
  app.access.invite(who, { name: 'Maria', email: 'maria@example.test', role, ...(scopeIds ? { scopeIds } : {}) });

describe('roles and permissions', () => {
  it('lists only calls that exist', () => {
    for (const call of Object.keys(CALLS)) {
      const [slice, name] = call.split('.') as [keyof typeof slices, string];
      expect({ ...slices[slice].queries, ...slices[slice].commands }, call).toHaveProperty(name);
    }
  });

  it('refuses a call without a rule, an unknown account and a suspended one', async () => {
    await expect(app.fan.now(irina, undefined as never)).rejects.toMatchObject(refused());
    await expect(app.org.clock(as('a-nobody'), undefined)).rejects.toMatchObject(refused('unauthorized'));
    await app.access.patchAccount(irina, { accountId: 'a-ana', status: 'suspended' });
    await expect(app.org.density(ana, undefined)).rejects.toMatchObject(refused('unauthorized'));
  });

  it('lets each role do its own work and nothing else', async () => {
    await expect(app.org.setZoneDensity(luca, { zoneId: 'D', rho: 0.5 })).resolves.toBeDefined();
    await expect(app.org.setZoneDensity(sonia, { zoneId: 'D', rho: 0.5 })).rejects.toMatchObject(refused());
    await expect(app.ugc.queue(mihai, undefined)).resolves.toEqual([]);
    await expect(app.quests.list(mihai, undefined)).rejects.toMatchObject(refused());
    await expect(app.access.festivals(teo, undefined)).resolves.toHaveLength(4);
    await expect(app.access.createFestival(teo, { name: 'Nova', city: 'Iasi', startsOn: '2027-09-01', attendees: 100 })).rejects.toMatchObject(refused());
    await expect(app.access.settings(dan, undefined)).rejects.toMatchObject(refused());
    await expect(app.checkin.station(pavel, { stationId: 'st-pulse' })).resolves.toBeDefined();
    await expect(app.checkin.station(pavel, { stationId: 'st-volta' })).rejects.toBeDefined();
  });

  it('keeps every partner inside its own brand or artist', async () => {
    await expect(app.brand.stats(bea, { brandId: 'pulse' })).resolves.toBeDefined();
    await expect(app.brand.stats(bea, { brandId: 'volta' })).rejects.toMatchObject(refused());
    await expect(app.partners.admin(vlad, { brandId: 'pulse' })).rejects.toMatchObject(refused());
    await expect(app.partners.list(bea, undefined)).rejects.toMatchObject(refused());
    await expect(app.artist.stats(ostra, { artistId: 'nova-kairo' })).rejects.toMatchObject(refused());
    await expect(app.artist.stats(kim, { artistId: 'nova-kairo' })).resolves.toBeDefined();
  });

  it('keeps a festival out of another festival', async () => {
    await expect(app.org.density(horia, undefined)).rejects.toMatchObject(refused());
    await expect(app.partners.admin(horia, { brandId: 'pulse' })).rejects.toMatchObject(refused());
    expect((await app.access.festivals(horia, undefined)).map((f) => f.id)).toEqual(['mareea']);
    await expect(app.access.patchFestival(horia, { festivalId: 'aurora', modules: { ugc: false } })).rejects.toMatchObject(refused('not_found'));
    expect((await app.access.team(horia, undefined)).accounts.map((a) => a.id)).toEqual(['a-horia']);
  });

  it('applies a change of the matrix at once, and keeps the fixed cells fixed', async () => {
    const cell = { role: 'analyst' as const, module: 'crowd' as const, action: 'edit' as const, allowed: true };
    await expect(app.access.setPermission(ana, cell)).rejects.toMatchObject(refused());
    await app.access.setPermission(irina, cell);
    await expect(app.org.setZoneDensity(sonia, { zoneId: 'D', rho: 0.5 })).resolves.toBeDefined();
    await expect(app.access.setPermission(irina, { ...cell, role: 'super_admin', allowed: false })).rejects.toMatchObject(refused());
    await expect(app.access.setPermission(irina, { ...cell, role: 'brand_owner' })).rejects.toMatchObject(refused());
  });

  it('opens a support visit that only looks, for a short time, with its reason in the log', async () => {
    await app.access.startSupport(dan, { accountId: 'a-bea', reason: 'Cannot see the boosts' });
    const me = await app.access.me(dan, undefined);
    expect(me).toMatchObject({ level: 'brand', support: { name: 'Bea' } });
    expect(me.permissions.every((p) => p.endsWith('.view'))).toBe(true);
    await expect(app.brand.stats(dan, { brandId: 'pulse' })).resolves.toBeDefined();
    await expect(app.partners.sendMessage(dan, { brandId: 'pulse', text: 'Hello' })).rejects.toMatchObject(refused());
    now += 31 * 60_000;
    expect((await app.access.me(dan, undefined)).support).toBeNull();
    expect((await app.access.audit(irina, undefined))[0]).toMatchObject({ who: 'Dan', text: 'Looked as Bea: “Cannot see the boosts”' });
    await expect(app.access.startSupport(ana, { accountId: 'a-bea', reason: 'Just looking' })).rejects.toMatchObject(refused());
  });
});

describe('invitations', () => {
  it('works once, for the right scope, and stores no email or token', async () => {
    const { token, invitation } = await invite(bea, 'brand_editor', ['pulse']);
    expect(invitation).toMatchObject({ emailMasked: 'm•••@•••.test', invitedBy: 'Bea', status: 'open' });
    const accepted = await app.access.accept({ kind: 'system' }, { token, password: 'a long enough secret' });
    const id = await app.access.accountIdForToken({ kind: 'system' }, { token: accepted.token });
    await expect(app.brand.stats(as(id!), { brandId: 'pulse' })).resolves.toBeDefined();
    await expect(app.access.accept({ kind: 'system' }, { token })).rejects.toMatchObject(refused('already_done'));
    const stored = JSON.stringify(await app.state());
    expect(stored).not.toContain('maria@');
    expect(stored).not.toContain(token);
    expect(stored).not.toContain(accepted.token);
  });

  it('stays inside the inviter’s reach, expires and can be cancelled', async () => {
    await expect(invite(bea, 'brand_editor', ['volta'])).rejects.toMatchObject(refused());
    await expect(invite(bea, 'moderator')).rejects.toMatchObject(refused());
    await expect(invite(nico, 'brand_editor', ['pulse'])).rejects.toMatchObject(refused());
    await expect(invite(ana, 'super_admin')).rejects.toMatchObject(refused());
    await expect(invite(dan, 'super_admin')).rejects.toMatchObject(refused());

    const late = await invite(ana, 'moderator');
    now += 8 * 24 * 60 * 60_000;
    await expect(app.access.accept({ kind: 'system' }, { token: late.token })).rejects.toMatchObject(refused('already_done'));
    const cancelled = await invite(ana, 'moderator');
    await app.access.revokeInvitation(ana, { invitationId: cancelled.invitation.id });
    await expect(app.access.accept({ kind: 'system' }, { token: cancelled.token })).rejects.toMatchObject(refused('already_done'));
  });

  it('nobody changes their own access, and support cannot make a super admin', async () => {
    await expect(app.access.patchAccount(ana, { accountId: 'a-ana', role: 'moderator' })).rejects.toMatchObject(refused('bad_request'));
    await expect(app.access.patchAccount(dan, { accountId: 'a-teo', role: 'super_admin' })).rejects.toMatchObject(refused());
    await expect(app.access.patchAccount(dan, { accountId: 'a-irina', status: 'suspended' })).rejects.toMatchObject(refused());
    await expect(app.access.patchAccount(ana, { accountId: 'a-mihai', role: 'brand_owner' })).rejects.toMatchObject(refused('bad_request'));
  });
});

describe('the festival and its brands', () => {
  it('turns a module off on the fan’s phone and refuses its calls', async () => {
    const { fan } = await app.session.join({ kind: 'system' }, { nickname: 'Mara' });
    const mara: Actor = { kind: 'fan', id: fan.id };
    await app.access.patchFestival(ana, { festivalId: 'aurora', modules: { city_quests: false, people: false } });
    const city = (await app.fan.quests(mara, {})).filter((q) => q.location.kind === 'city');
    expect(city.length).toBeGreaterThan(0);
    expect(city.every((q) => q.paused)).toBe(true);
    await expect(app.journey.wantMate(mara, undefined)).rejects.toMatchObject(refused());
    await expect(app.access.patchFestival(ana, { festivalId: 'aurora', limits: { brands: 50 } })).rejects.toMatchObject(refused());
  });

  it('pays a boost only after the festival approves it, within the contract', async () => {
    const { fan } = await app.session.join({ kind: 'system' }, { nickname: 'Mara' });
    const points = async () => (await app.fan.quests({ kind: 'fan', id: fan.id }, {})).find((q) => q.id === 'q-pulse')!;
    await app.org.setZoneDensity(ana, { zoneId: 'D', rho: 0.6 });
    const { festivalTime } = await app.org.clock(bea, undefined);
    const start = festivalTime;
    const boost = await app.partners.requestBoost(bea, { brandId: 'pulse', start, hours: 2, note: 'Between the two big sets' });
    expect((await points()).multiplier).toBe(1);
    await expect(app.partners.decideBoost(bea, { boostId: boost.id, approved: true })).rejects.toMatchObject(refused());
    await app.partners.decideBoost(ana, { boostId: boost.id, approved: true });
    const boosted = await points();
    expect(boosted).toMatchObject({ multiplier: 2, pointsShown: boosted.points * 2 });

    // It opened at 21:20, so 21:00 is half boosted and says nothing; 22:00 is the first full hour.
    const effect = async () => (await app.brand.stats(bea, { brandId: 'pulse' })).boostEffect;
    expect(await effect()).toBeNull();
    await app.org.setClock(ana, { festivalTime: '2027-07-10T23:10:00+03:00' });
    expect(await effect()).toMatchObject({ hours: 1 });

    await app.partners.setPolicy(ana, { brandId: 'pulse', boostsMax: 1 });
    const later = new Date(Date.parse(start) + 5 * 3_600_000).toISOString();
    await expect(app.partners.requestBoost(bea, { brandId: 'pulse', start: later, hours: 1, note: '' })).rejects.toMatchObject(refused('limit_reached'));
    await expect(app.partners.setPolicy(ana, { brandId: 'pulse', questsMax: 99 })).rejects.toMatchObject(refused('limit_reached'));
  });

  it('shows a brand only what the festival shares, and its page only once approved', async () => {
    await app.partners.setPolicy(ana, { brandId: 'pulse', stats: ['hours'] });
    expect(await app.brand.stats(bea, { brandId: 'pulse' })).toMatchObject({ quests: [], rewards: [], hidden: ['funnel', 'segments', 'rewards', 'boosts'] });
    expect((await app.brand.stats(ana, { brandId: 'pulse' })).quests.length).toBeGreaterThan(0);

    const headline = async () => (await app.partners.pages({ kind: 'system' }, undefined)).find((p) => p.brandId === 'pulse')?.headline;
    const before = await headline();
    await app.partners.sendPage(bea, { brandId: 'pulse', headline: 'New tonight', story: 'Come and see.' });
    expect(await headline()).toBe(before);
    await app.partners.decidePage(ana, { brandId: 'pulse', approved: true });
    expect(await headline()).toBe('New tonight');
  });

  it("opens another festival's owner nothing of this one", async () => {
    const horia: Actor = { kind: 'account', id: 'a-horia' };
    expect((await app.access.me(horia, undefined)).permissions).toEqual(['festivals.view', 'festivals.edit']);
    await expect(app.partners.list(horia, undefined)).rejects.toMatchObject(refused());
    await expect(app.access.patchFestival(horia, { festivalId: 'aurora', modules: { ugc: false } })).rejects.toMatchObject({ code: 'not_found' });
  });

  it('writes who changed what, from what to what', async () => {
    await app.access.patchFestival(ana, { festivalId: 'aurora', modules: { ugc: false } });
    await app.org.setZoneDensity(luca, { zoneId: 'D', rho: 0.9 });
    await app.org.setZoneDensity(luca, { zoneId: 'D', rho: 0.3 });
    await app.access.setPermission(irina, { role: 'analyst', module: 'crowd', action: 'edit', allowed: true });
    const all = await app.access.audit(irina, undefined);
    expect(all[0]).toMatchObject({ who: 'Irina', role: 'super_admin', before: 'off', after: 'on' });
    expect(all[1]).toMatchObject({ who: 'Luca', before: '90%', after: '30%' });
    expect(all[3]).toMatchObject({ who: 'Ana', before: 'ugc on', after: 'ugc off' });
    expect((await app.access.audit(ana, undefined)).map((l) => l.module)).not.toContain('roles');
    await expect(app.access.audit(bea, undefined)).rejects.toMatchObject(refused());
  });
});
