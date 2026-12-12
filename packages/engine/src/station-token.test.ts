import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import {
  CODE_ALPHABET,
  parseStationToken,
  signStationToken,
  tokenWindow,
  verifyStationCode,
  verifyStationToken,
} from './station-token';

const SECRET = 'test-secret-st-07';
const OTHER_SECRET = 'test-secret-st-09';
// 1_800_000_000 s is exactly window 90_000_000 (20 s windows).
const T0 = 1_800_000_000_000;
const SEC = 1000;

describe('tokenWindow', () => {
  it('counts 20-second windows from the epoch', () => {
    expect(tokenWindow(T0)).toBe(90_000_000);
    expect(tokenWindow(T0 + 19_999)).toBe(90_000_000);
    expect(tokenWindow(T0 + 20 * SEC)).toBe(90_000_001);
  });
});

describe('signStationToken', () => {
  it('builds <station>.<window>.<first 12 base64url characters of the HMAC>', async () => {
    const { token, window, expiresInSec } = await signStationToken('st-07', SECRET, T0 + 5 * SEC);
    // Worked out independently with Node's own HMAC.
    const sig = createHmac('sha256', SECRET).update('st-07|90000000').digest('base64url').slice(0, 12);
    expect(token).toBe(`st-07.90000000.${sig}`);
    expect(window).toBe(90_000_000);
    expect(expiresInSec).toBe(15);
  });

  it('gives a 6-character code from the readable alphabet', async () => {
    const { code } = await signStationToken('st-07', SECRET, T0);
    expect(code).toHaveLength(6);
    expect([...code].every((c) => CODE_ALPHABET.includes(c))).toBe(true);
  });

  it('changes the token and the code with each window', async () => {
    const a = await signStationToken('st-07', SECRET, T0);
    const b = await signStationToken('st-07', SECRET, T0 + 20 * SEC);
    expect(a.token).not.toBe(b.token);
    expect(a.code).not.toBe(b.code);
  });
});

describe('verifyStationToken', () => {
  it('accepts a token in its own window and the next one, then rejects it', async () => {
    const { token } = await signStationToken('st-07', SECRET, T0);
    expect(await verifyStationToken(token, SECRET, T0 + 19 * SEC)).toEqual({ ok: true, stationId: 'st-07', window: 90_000_000 });
    expect(await verifyStationToken(token, SECRET, T0 + 39 * SEC)).toEqual({ ok: true, stationId: 'st-07', window: 90_000_000 });
    expect(await verifyStationToken(token, SECRET, T0 + 40 * SEC)).toEqual({ ok: false, reason: 'expired' });
  });

  it('rejects a token from a window that has not started', async () => {
    const { token } = await signStationToken('st-07', SECRET, T0 + 20 * SEC);
    expect(await verifyStationToken(token, SECRET, T0)).toEqual({ ok: false, reason: 'expired' });
  });

  it('rejects a changed station id, signature or window, and the wrong secret', async () => {
    const { token } = await signStationToken('st-07', SECRET, T0);
    const [, w, sig] = token.split('.');
    const flipped = (sig!.startsWith('A') ? 'B' : 'A') + sig!.slice(1);
    expect(await verifyStationToken(`st-09.${w}.${sig}`, SECRET, T0)).toEqual({ ok: false, reason: 'bad_signature' });
    expect(await verifyStationToken(`st-07.${w}.${flipped}`, SECRET, T0)).toEqual({ ok: false, reason: 'bad_signature' });
    expect(await verifyStationToken(`st-07.${Number(w) - 1}.${sig}`, SECRET, T0)).toEqual({ ok: false, reason: 'bad_signature' });
    expect(await verifyStationToken(token, OTHER_SECRET, T0)).toEqual({ ok: false, reason: 'bad_signature' });
  });

  it('rejects a token that is not <station>.<window>.<signature>', async () => {
    for (const bad of ['', 'st-07', 'st-07.90000000', '.90000000.abcdefghijkl', 'st-07.9e7.abcdefghijkl', 'st-07.090000000.abcdefghijkl','st-07.90000000.short']) {
      expect(await verifyStationToken(bad, SECRET, T0)).toEqual({ ok: false, reason: 'malformed' });
    }
  });

  it('accepts a station id that contains a dot', async () => {
    const { token } = await signStationToken('aurora.st-07', SECRET, T0);
    expect(parseStationToken(token)?.stationId).toBe('aurora.st-07');
    expect(await verifyStationToken(token, SECRET, T0)).toMatchObject({ ok: true, stationId: 'aurora.st-07' });
  });
});

describe('verifyStationCode', () => {
  const stations = [
    { stationId: 'st-09', secret: OTHER_SECRET },
    { stationId: 'st-07', secret: SECRET },
  ];

  it('finds the station whose code was typed, in its window and the next one', async () => {
    const { code } = await signStationToken('st-07', SECRET, T0);
    expect(await verifyStationCode(code, stations, T0)).toEqual({ ok: true, stationId: 'st-07', window: 90_000_000 });
    expect(await verifyStationCode(code, stations, T0 + 39 * SEC)).toEqual({ ok: true, stationId: 'st-07', window: 90_000_000 });
    expect(await verifyStationCode(code, stations, T0 + 40 * SEC)).toEqual({ ok: false, reason: 'unknown_code' });
  });

  it('accepts lower case, spaces and a dash', async () => {
    const { code } = await signStationToken('st-07', SECRET, T0);
    const typed = ` ${code.slice(0, 3).toLowerCase()}-${code.slice(3)} `;
    expect(await verifyStationCode(typed, stations, T0)).toMatchObject({ ok: true, stationId: 'st-07' });
  });

  it('rejects a code no station shows', async () => {
    const { code } = await signStationToken('st-07', SECRET, T0);
    const other = CODE_ALPHABET[(CODE_ALPHABET.indexOf(code[0]!) + 1) % CODE_ALPHABET.length] + code.slice(1);
    expect(await verifyStationCode(other, stations, T0)).toEqual({ ok: false, reason: 'unknown_code' });
    expect(await verifyStationCode('ABC', stations, T0)).toEqual({ ok: false, reason: 'unknown_code' });
  });
});
