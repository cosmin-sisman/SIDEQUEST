// The brand panel (§13.6, demo scenarios C8–C9): a brand's numbers, from recorded events only.
// Owner: the console lane. The per-quest funnel and the check-ins come from the campaign slice,
// the zone density from the org slice; this slice counts what only the brand panel needs.
import { BrandStatPart, type Actor, type BrandStats, type Genre, type StoredEvent } from '@sidequest/contracts';
import * as campaign from './campaign';
import * as fan from './fan';
import { DomainError, payloadOf, type Command, type Query, type ReduceCtx } from './kernel';
import * as org from './org';
import * as partners from './partners';

/** Distinct fans per quest id, and claim counts per reward id. */
export type BrandState = {
  shown: Record<string, string[]>;
  completed: Record<string, string[]>;
  claimed: Record<string, number>;
  redeemed: Record<string, number>;
};

export const initial: BrandState = { shown: {}, completed: {}, claimed: {}, redeemed: {} };

const addFan = (map: Record<string, string[]>, questId: string, fanId: string) =>
  map[questId]?.includes(fanId) ? map : { ...map, [questId]: [...(map[questId] ?? []), fanId] };
const inc = (map: Record<string, number>, id: string) => ({ ...map, [id]: (map[id] ?? 0) + 1 });

export function reduce(state: BrandState, event: StoredEvent, _ctx: ReduceCtx): BrandState {
  const shown = payloadOf(event, 'quests_shown');
  if (shown) return { ...state, shown: shown.questIds.reduce((m, q) => addFan(m, q, shown.fanId), state.shown) };
  const wave = payloadOf(event, 'notification_wave_sent');
  if (wave) return { ...state, shown: wave.fanIds.reduce((m, fanId) => addFan(m, wave.questId, fanId), state.shown) };
  const done = payloadOf(event, 'checkin_recorded') ?? payloadOf(event, 'quest_completed');
  if (done) return { ...state, completed: addFan(state.completed, done.questId, done.fanId) };
  const claimed = payloadOf(event, 'reward_claimed');
  if (claimed) return { ...state, claimed: inc(state.claimed, claimed.rewardId) };
  const redeemed = payloadOf(event, 'reward_redeemed');
  if (redeemed) return { ...state, redeemed: inc(state.redeemed, redeemed.rewardId) };
  return state;
}

const HOUR = 60 * 60_000;
/** The hours the panel lists before the current one, besides any earlier hour with check-ins. */
const HOURS_BACK = 3;
/** A segment smaller than this could point at a person. */
const SEGMENT_MIN = 10;
export const SUMMARY_LABEL = 'Summary from the numbers';

/** The organizer sees every brand; a brand only itself. */
function requireBrandReader(actor: Actor, brandId: string): void {
  if (actor.kind === 'organizer') return;
  if (actor.kind === 'brand' && actor.id === brandId) return;
  throw new DomainError('forbidden', 'This panel belongs to another brand');
}

/** GET /api/brands/{id}/stats. */
const stats: Query<{ brandId: string }, BrandStats> = (state, ctx, actor, { brandId }) => {
  const brand = ctx.content.brands.find((b) => b.id === brandId);
  if (!brand) throw new DomainError('not_found', `No brand ${brandId}`);
  requireBrandReader(actor, brandId);

  const b = state.brand;
  const quests = ctx.content.quests.filter((q) => q.brandId === brandId);
  const rewards = ctx.content.rewards.filter((r) => r.brandId === brandId);
  const stations = ctx.content.stations.filter((s) => s.brandId === brandId);
  const zoneId = stations.find((s) => s.zoneId !== null)?.zoneId ?? null;

  const funnels = quests
    .filter((q) => q.phase === 'festival')
    .map((q) => ({
      questId: q.id,
      title: q.title,
      maxPeople: campaign.placesLimit(state, q.id),
      funnel: campaign.questFunnel(state, ctx, q.id),
    }));
  const distinct = (map: Record<string, string[]>) => new Set(quests.flatMap((q) => map[q.id] ?? [])).size;
  const checkins = campaign.arrivalTimesAt(state, new Set(stations.map((s) => s.id)));
  const rewardRows = rewards.map((r) => {
    const redeemed = b.redeemed[r.id] ?? 0;
    return { rewardId: r.id, name: r.name, stock: r.stock, claimed: b.claimed[r.id] ?? 0, redeemed, stockLeft: Math.max(0, r.stock - redeemed) };
  });

  const nowHour = Math.floor(ctx.festivalNowMs / HOUR) * HOUR;
  const hours = new Set<number>();
  for (let h = nowHour - HOURS_BACK * HOUR; h <= nowHour; h += HOUR) hours.add(h);
  for (const ms of checkins) if (ms <= ctx.festivalNowMs) hours.add(Math.floor(ms / HOUR) * HOUR);
  const perHour = [...hours]
    .sort((x, y) => x - y)
    .map((hour) => ({
      hour: new Date(hour).toISOString(),
      checkins: checkins.filter((ms) => ms >= hour && ms < hour + HOUR).length,
      zoneRhoAvg: zoneId ? round2(org.simulatedDensityAt(state, ctx, hour + HOUR / 2)[zoneId] ?? 0) : null,
    }));

  const funnel = {
    shown: distinct(b.shown),
    accepted: funnels.reduce((sum, q) => sum + q.funnel.started, 0),
    checkedIn: checkins.length,
    completed: distinct(b.completed),
    claimed: rewardRows.reduce((sum, r) => sum + r.claimed, 0),
  };

  // Who came to the stand, by the music they picked. Fewer than 10 people is never shown, to anyone.
  const visitors = new Set(partners.visitorsOf(state, ctx, brandId));
  const byGenre = new Map<Genre, number>();
  for (const id of visitors) for (const genre of fan.profile(state, id)?.genres ?? []) byGenre.set(genre, (byGenre.get(genre) ?? 0) + 1);
  const segments = [...byGenre].filter(([, users]) => users >= SEGMENT_MIN).map(([genre, users]) => ({ genre, users })).sort((x, y) => y.users - x.users);

  // Only whole hours that have ended: half an hour of boost says nothing.
  const ended = perHour.filter((h) => Date.parse(h.hour) + HOUR <= ctx.festivalNowMs);
  const boostedAt = (ms: number) => partners.boostAt(state, brandId, ms) > 1;
  const boosted = ended.filter((h) => boostedAt(Date.parse(h.hour)) && boostedAt(Date.parse(h.hour) + HOUR - 1));
  const others = ended.filter((h) => !boostedAt(Date.parse(h.hour)) && !boostedAt(Date.parse(h.hour) + HOUR - 1));
  const average = (list: typeof perHour) => (list.length === 0 ? 0 : Math.round((list.reduce((sum, h) => sum + h.checkins, 0) / list.length) * 10) / 10);

  // A brand gets the parts the festival shares; the others leave the server empty.
  const hidden = actor.kind === 'brand' ? BrandStatPart.options.filter((part) => !partners.policyOf(state, brandId).stats.includes(part)) : [];
  const off = (part: BrandStatPart) => hidden.includes(part);
  const shownFunnels = off('funnel') ? [] : funnels;
  const shownRewards = off('rewards') ? [] : rewardRows;

  return {
    brandId,
    window: { from: new Date(Math.min(...hours)).toISOString(), to: new Date(ctx.festivalNowMs).toISOString() },
    funnel: off('funnel') ? { shown: 0, accepted: 0, checkedIn: 0, completed: 0, claimed: 0 } : funnel,
    perHour: off('hours') ? [] : perHour,
    segments: off('segments') ? [] : segments,
    aiSummary: null,
    source: zoneId ? 'events+sim' : 'events',
    quests: shownFunnels,
    rewards: shownRewards,
    summary: { label: SUMMARY_LABEL, text: off('funnel') ? '' : summaryText(brand.name, shownFunnels, shownRewards, checkins.length) },
    boostEffect: off('boosts') || boosted.length === 0 ? null : { boosted: average(boosted), others: average(others), hours: boosted.length },
    hidden,
  };
};

const round2 = (x: number) => Math.round(x * 100) / 100;

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** The C9 jury sentence, written from the numbers: no model, nothing the numbers don't say. */
export function summaryText(
  brandName: string,
  quests: BrandStats['quests'],
  rewards: BrandStats['rewards'],
  checkins: number,
): string {
  const lines: string[] = [];
  for (const q of quests) {
    const f = q.funnel;
    if (f.notified === 0 && f.started === 0 && f.arrived === 0) continue;
    const asked = q.maxPeople !== null ? `${brandName} asked for ${plural(q.maxPeople, 'person', 'people')} at the stand. ` : '';
    const other =
      f.arrived === 0 ? '' : f.fromOtherZone === f.arrived ? (f.arrived === 2 ? ', both from another zone' : f.arrived === 1 ? ', from another zone' : ', all from another zone') : `, ${f.fromOtherZone} of them from another zone`;
    lines.push(`${q.title}: ${asked}${asked ? 'We' : 'we'} notified ${f.notified}, ${f.started} started, ${f.arrived} arrived${other}.`);
  }
  lines.push(`${plural(checkins, 'check-in', 'check-ins')} at the stand so far.`);
  for (const r of rewards) {
    if (r.claimed === 0 && r.redeemed === 0) continue;
    lines.push(`${r.name}: ${r.claimed} claimed, ${r.redeemed} handed out, ${r.stockLeft} left.`);
  }
  return lines.join(' ');
}

export const queries = { stats } satisfies Record<string, Query<any, any>>;
export const commands = {} satisfies Record<string, Command<any, any>>;
