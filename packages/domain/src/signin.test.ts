import { aurora } from '@sidequest/content';
import type { Actor, Mail, StoredEvent } from '@sidequest/contracts';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp, type App, type EventLog, type SocialGate } from './kernel';
import { createMemoryLog } from './memory-log';

const system: Actor = { kind: 'system' };
const nobody: Actor = { kind: 'fan' };
const irina: Actor = { kind: 'account', id: 'a-irina' };
const join = { nickname: 'Mira', genres: ['techno' as const], artistIds: [], isAdult: true };
const PASSWORD = 'a long enough secret';
const social: SocialGate = {
  providers: ['google'],
  identify: async (_provider, credential) => (credential.startsWith('ok:') ? { subject: credential, email: credential.slice(3), name: 'Mira T' } : null),
};

let app: App;
let log: EventLog;
let now: number;
let mails: Mail[];
const make = (mail = true) => {
  log = createMemoryLog();
  return createApp({
    log,
    content: aurora,
    secret: 'test-secret-test-secret',
    now: () => now,
    newId: () => crypto.randomUUID(),
    ...(mail ? { mail: async (m: Mail) => void mails.push(m), social } : {}),
  });
};
beforeEach(() => {
  now = Date.parse('2026-12-12T10:00:00Z');
  mails = [];
  app = make();
});

const code = () => mails.at(-1)!.code!;
const other = (c: string) => (c === '000000' ? '000001' : '000000');
async function signUp(email = 'mira@example.test') {
  const { challengeId } = await app.signin.sendCode(nobody, { email, purpose: 'fan_sign_up' });
  return app.signin.register(nobody, { challengeId, code: code(), password: PASSWORD, join });
}
const fanOf = (token: string) => app.session.fanIdForToken(system, { token });

describe('a fan with an email', () => {
  it('registers with the code, signs out, and comes back with the password or a code', async () => {
    const made = await signUp();
    expect(await fanOf(made.token)).toBe(made.fan.id);
    expect(await app.signin.mine({ kind: 'fan', id: made.fan.id }, undefined)).toEqual({ email: 'm•••@•••.test', password: true, social: [] });
    await app.signin.signOut(nobody, { token: made.token });
    expect(await fanOf(made.token)).toBeNull();

    const back = await app.signin.fanPassword(nobody, { email: 'mira@example.test', password: PASSWORD });
    expect(back.fan).toEqual(made.fan);
    expect(await fanOf(back.token)).toBe(made.fan.id);

    const { challengeId } = await app.signin.sendCode(nobody, { email: 'mira@example.test', purpose: 'fan_sign_in' });
    expect((await app.signin.fanCode(nobody, { challengeId, code: code() })).fan.id).toBe(made.fan.id);
  });

  it('opens the existing account when the address registers twice', async () => {
    const first = await signUp();
    expect((await signUp()).fan.id).toBe(first.fan.id);
  });

  it('keeps the points of a nickname that becomes an account, and never takes another one over', async () => {
    const guest = await app.session.join(nobody, join);
    const me: Actor = { kind: 'fan', id: guest.fan.id };
    const { challengeId } = await app.signin.sendCode(me, { email: 'guest@example.test', purpose: 'fan_sign_up' });
    await app.signin.save(me, { challengeId, code: code(), password: PASSWORD });
    expect((await app.signin.fanPassword(nobody, { email: 'guest@example.test', password: PASSWORD })).fan.id).toBe(guest.fan.id);

    const second = await app.session.join(nobody, join);
    const taken = await app.signin.sendCode(nobody, { email: 'guest@example.test', purpose: 'fan_sign_up' });
    await expect(app.signin.save({ kind: 'fan', id: second.fan.id }, { challengeId: taken.challengeId, code: code(), password: PASSWORD })).rejects.toMatchObject({ code: 'already_done' });
  });

  it('closes after ten wrong passwords, and opens again in 15 minutes', async () => {
    await signUp();
    const attempt = (password: string) => app.signin.fanPassword(nobody, { email: 'mira@example.test', password });
    for (let i = 0; i < 10; i++) await expect(attempt('wrong wrong wrong')).rejects.toMatchObject({ code: 'unauthorized' });
    await expect(attempt(PASSWORD)).rejects.toMatchObject({ code: 'rate_limited' });
    now += 15 * 60_000 + 1;
    await expect(attempt(PASSWORD)).resolves.toBeDefined();
  }, 60_000);
});

describe('codes', () => {
  it('work once, for ten minutes, and die after five wrong tries', async () => {
    await signUp();
    const ask = async () => (await app.signin.sendCode(nobody, { email: 'mira@example.test', purpose: 'fan_sign_in' })).challengeId;
    const dead = { code: 'invalid_token' };

    const used = await ask();
    await app.signin.fanCode(nobody, { challengeId: used, code: code() });
    await expect(app.signin.fanCode(nobody, { challengeId: used, code: code() })).rejects.toMatchObject(dead);

    const late = await ask();
    now += 10 * 60_000;
    await expect(app.signin.fanCode(nobody, { challengeId: late, code: code() })).rejects.toMatchObject(dead);

    const guessed = await ask();
    for (let i = 0; i < 5; i++) await expect(app.signin.fanCode(nobody, { challengeId: guessed, code: other(code()) })).rejects.toMatchObject(dead);
    await expect(app.signin.fanCode(nobody, { challengeId: guessed, code: code() })).rejects.toMatchObject(dead);
  });

  it('say the same for an unknown address, and send it nothing', async () => {
    const known = await app.signin.sendCode(nobody, { email: 'ana@aurora.test', purpose: 'staff' });
    expect(mails).toHaveLength(1);
    const unknown = await app.signin.sendCode(nobody, { email: 'stranger@example.test', purpose: 'staff' });
    expect(mails).toHaveLength(1);
    expect(Object.keys(unknown)).toEqual(Object.keys(known));
  });

  it('stop after five for one address', async () => {
    const ask = () => app.signin.sendCode(nobody, { email: 'ana@aurora.test', purpose: 'staff' });
    for (let i = 0; i < 5; i++) await ask();
    await expect(ask()).rejects.toMatchObject({ code: 'rate_limited' });
  });

  it('never open another door: a staff code is not a fan code', async () => {
    const { challengeId } = await app.signin.sendCode(nobody, { email: 'ana@aurora.test', purpose: 'staff' });
    await expect(app.signin.fanCode(nobody, { challengeId, code: code() })).rejects.toMatchObject({ code: 'invalid_token' });
  });

  it('are refused where no email is connected', async () => {
    app = make(false);
    await expect(app.signin.sendCode(nobody, { email: 'ana@aurora.test', purpose: 'staff' })).rejects.toMatchObject({ code: 'not_connected' });
    await expect(app.signin.fanSocial(nobody, { provider: 'google', credential: 'ok:a@example.test' })).rejects.toMatchObject({ code: 'not_connected' });
    expect((await app.access.invite(irina, { name: 'Maria', email: 'maria@example.test', role: 'moderator' })).mailed).toBe(false);
  });
});

describe('staff', () => {
  const invite = () => app.access.invite(irina, { name: 'Maria', email: 'maria@example.test', role: 'moderator' });
  async function signInAs(email: string) {
    const { challengeId } = await app.signin.sendCode(nobody, { email, purpose: 'staff' });
    return app.signin.staffCode(nobody, { challengeId, code: code() });
  }

  it('come in by the link once, set up the account, then by a code', async () => {
    const { token } = await invite();
    expect(mails.at(-1)).toMatchObject({ to: 'maria@example.test', link: `/invite/${token}` });
    const made = await app.access.accept(nobody, { token, name: 'Maria P' });
    expect(made.account).toMatchObject({ name: 'Maria P', membership: { role: 'moderator' } });
    await expect(app.access.accept(nobody, { token })).rejects.toMatchObject({ code: 'already_done' });

    const back = await signInAs('maria@example.test');
    expect(back.account).toMatchObject({ id: made.account.id, name: 'Maria P' });
    expect(await app.access.accountIdForToken(system, { token: back.token })).toBe(made.account.id);
    await expect(invite()).rejects.toMatchObject({ code: 'already_done' });
    expect((await app.access.audit(irina, undefined)).map((l) => l.text)).toContain('Signed in');
  });

  it('stay signed in for 12 hours, or until they sign out', async () => {
    const first = await signInAs('irina@sidequest.test');
    await app.signin.signOut(nobody, { token: first.token });
    expect(await app.access.accountIdForToken(system, { token: first.token })).toBeNull();
    const second = await signInAs('irina@sidequest.test');
    now += 12 * 60 * 60_000;
    expect(await app.access.accountIdForToken(system, { token: second.token })).toBeNull();
  });

  it('get no code while suspended', async () => {
    await app.access.patchAccount(irina, { accountId: 'a-ana', status: 'suspended' });
    await app.signin.sendCode(nobody, { email: 'ana@aurora.test', purpose: 'staff' });
    expect(mails).toHaveLength(0);
  });
});

describe('a social account', () => {
  it('asks for a nickname the first time, then opens the same fan', async () => {
    const credential = 'ok:mira@example.test';
    expect(await app.signin.fanSocial(nobody, { provider: 'google', credential })).toEqual({ status: 'new', name: 'Mira T' });
    const made = await app.signin.fanSocial(nobody, { provider: 'google', credential, join });
    const back = await app.signin.fanSocial(nobody, { provider: 'google', credential });
    if (made.status !== 'in' || back.status !== 'in') throw new Error('expected both to be signed in');
    expect(back.fan).toEqual(made.fan);
    expect(await app.signin.mine({ kind: 'fan', id: made.fan.id }, undefined)).toEqual({ email: 'm•••@•••.test', password: false, social: ['google'] });
  });

  it('opens the email account with the same address, and refuses what the provider does not confirm', async () => {
    const made = await signUp();
    expect(await app.signin.fanSocial(nobody, { provider: 'google', credential: 'ok:mira@example.test' })).toMatchObject({ status: 'in', fan: made.fan });
    await expect(app.signin.fanSocial(nobody, { provider: 'google', credential: 'forged' })).rejects.toMatchObject({ code: 'unauthorized' });
  });
});

it('records no address, password or code', async () => {
  await signUp();
  const { token } = await app.access.invite(irina, { name: 'Maria', email: 'maria@example.test', role: 'moderator' });
  const written = JSON.stringify((await log.all()) as StoredEvent[]);
  for (const secret of ['mira@example.test', 'maria@example.test', PASSWORD, token, `"${code()}"`]) expect(written).not.toContain(secret);
});

describe('a server without email', () => {
  const TEAM = 'the-team-code-for-tests';
  const open = (teamCode?: string) =>
    createApp({ log: createMemoryLog(), content: aurora, secret: 'test-secret-test-secret', now: () => now, newId: () => crypto.randomUUID(), ...(teamCode ? { teamCode } : {}) });
  const bea = { teamCode: TEAM, name: 'Bea N', email: 'bea.n@example.test', password: PASSWORD, role: 'brand_owner' as const, scopeIds: ['pulse'] };

  it('opens a fan account with a password, once per address', async () => {
    app = open();
    const made = await app.signin.registerOpen(nobody, { email: 'mira@example.test', password: PASSWORD, join });
    expect((await app.signin.fanPassword(nobody, { email: 'mira@example.test', password: PASSWORD })).fan).toEqual(made.fan);
    await expect(app.signin.registerOpen(nobody, { email: 'mira@example.test', password: PASSWORD, join })).rejects.toMatchObject({ code: 'already_done' });
  });

  it('keeps a guest under an email, and never another fan\'s', async () => {
    app = open();
    const guest = await app.session.join(nobody, join);
    await app.signin.saveOpen({ kind: 'fan', id: guest.fan.id }, { email: 'guest@example.test', password: PASSWORD });
    expect((await app.signin.fanPassword(nobody, { email: 'guest@example.test', password: PASSWORD })).fan.id).toBe(guest.fan.id);
    const second = await app.session.join(nobody, join);
    await expect(app.signin.saveOpen({ kind: 'fan', id: second.fan.id }, { email: 'guest@example.test', password: PASSWORD })).rejects.toMatchObject({ code: 'already_done' });
  });

  it('gives a staff account in any role to whoever holds the team code, and to nobody else', async () => {
    app = open(TEAM);
    await expect(app.signin.staffRegister(nobody, { ...bea, teamCode: 'a-wrong-team-code' })).rejects.toMatchObject({ code: 'forbidden' });
    const made = await app.signin.staffRegister(nobody, bea);
    expect(made.account.membership).toEqual({ role: 'brand_owner', festivalId: 'aurora', scopeIds: ['pulse'] });
    expect(await app.access.accountIdForToken(system, { token: made.token })).toBe(made.account.id);
    const back = await app.signin.staffPassword(nobody, { email: bea.email, password: PASSWORD });
    expect(back.account.id).toBe(made.account.id);
    await expect(app.signin.staffPassword(nobody, { email: bea.email, password: 'not the right one' })).rejects.toMatchObject({ code: 'unauthorized' });
    // The invented people have no password, so nobody signs in as them.
    await expect(app.signin.staffPassword(nobody, { email: 'irina@sidequest.test', password: PASSWORD })).rejects.toMatchObject({ code: 'unauthorized' });
  });

  it('asks an invited person for a password, and they come back with it', async () => {
    app = open(TEAM);
    const owner = await app.signin.staffRegister(nobody, { ...bea, email: 'own@example.test', role: 'super_admin', scopeIds: [] });
    const { token } = await app.access.invite({ kind: 'account', id: owner.account.id }, { name: 'Luca P', email: 'luca.p@example.test', role: 'festival_editor' });
    await expect(app.access.accept(nobody, { token })).rejects.toMatchObject({ code: 'bad_request' });
    const { account } = await app.access.accept(nobody, { token, password: PASSWORD });
    expect((await app.signin.staffPassword(nobody, { email: 'luca.p@example.test', password: PASSWORD })).account.id).toBe(account.id);
  });

  it('has no team code unless the host gives one, and closes these doors once there is email', async () => {
    app = open();
    expect(await app.signin.options(system, undefined)).toEqual({ mail: false, social: [], teamCode: false });
    await expect(app.signin.staffRegister(nobody, bea)).rejects.toMatchObject({ code: 'not_connected' });
    app = make();
    await expect(app.signin.registerOpen(nobody, { email: 'mira@example.test', password: PASSWORD, join })).rejects.toMatchObject({ code: 'not_connected' });
  });
});
