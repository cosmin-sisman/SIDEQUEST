/**
 * The check-in slice: scans and codes at a station, points, chains, rewards and the station
 * screen (specification §8, §13.5; demo scenarios C3–C7, D10–D14).
 *
 * `award` is the only place that grants points. Everything here is a fold over the event log:
 * completions come from `checkin_recorded` and `quest_completed`, claims and redemptions from
 * `reward_claimed` and `reward_redeemed`.
 */
import type {
  Actor,
  CheckinResult,
  ClaimRewardResponse,
  ErrorCode,
  Quest,
  RedeemResponse,
  Reward,
  RewardView,
  StationQrResponse,
  StoredEvent,
} from '@sidequest/contracts';
import {
  CODE_ALPHABET,
  CODE_LENGTH,
  crowdLevel,
  normalizeStationCode,
  parseStationToken,
  signStationToken,
  verifyStationCode,
  verifyStationToken,
} from '@sidequest/engine';
import * as campaign from './campaign';
import * as fan from './fan';
import * as fraud from './fraud';
import { DomainError, type Command, type Ctx, type Decision, type NewEvent, type Query, type ReduceCtx } from './kernel';
import type { State } from './state';
import * as org from './org';
import * as partners from './partners';

// ─── State ─────────────────────────────────────────────────────────────────

type Station = Ctx['content']['stations'][number];

export interface Completion {
  fanId: string;
  questId: string;
  /** `null` for a quest done without a station (`self`, `schedule`). */
  stationId: string | null;
  pointsAwarded: number;
  multiplier: number;
  /** Real time of the event, epoch ms. */
  atMs: number;
  /** The event's place in the log (a UGC moment's anchor points at it). */
  seq: number;
}

export interface Claim {
  fanId: string;
  rewardId: string;
  code: string;
  /** Real time of the redemption, epoch ms; `null` until the stand redeems it. */
  redeemedAtMs: number | null;
}

export interface CheckinState {
  completions: readonly Completion[];
  claims: readonly Claim[];
}

export const initial: CheckinState = { completions: [], claims: [] };

export function reduce(slice: CheckinState, event: StoredEvent, _ctx: ReduceCtx): CheckinState {
  const p = event.payload as Record<string, unknown>;
  const atMs = Date.parse(event.at);
  switch (event.type) {
    case 'checkin_recorded':
    case 'quest_completed':
      return {
        ...slice,
        completions: [
          ...slice.completions,
          {
            fanId: p.fanId as string,
            questId: p.questId as string,
            stationId: event.type === 'checkin_recorded' ? (p.stationId as string) : null,
            pointsAwarded: p.pointsAwarded as number,
            multiplier: event.type === 'checkin_recorded' ? (p.multiplier as number) : 1,
            atMs,
            seq: event.seq,
          },
        ],
      };
    case 'reward_claimed':
      return {
        ...slice,
        claims: [
          ...slice.claims,
          { fanId: p.fanId as string, rewardId: p.rewardId as string, code: p.code as string, redeemedAtMs: null },
        ],
      };
    case 'reward_redeemed':
      return {
        ...slice,
        claims: slice.claims.map((c) => (c.code === p.code && c.redeemedAtMs === null ? { ...c, redeemedAtMs: atMs } : c)),
      };
    default:
      return slice;
  }
}

// ─── Selectors (signatures fixed by the kernel contract) ───────────────────

export function completed(state: State, fanId: string): ReadonlySet<string> {
  return new Set(state.checkin.completions.filter((c) => c.fanId === fanId).map((c) => c.questId));
}

/** A fan's completions, in the order they happened (the recap reads them). */
export function completionsOf(state: State, fanId: string): readonly Completion[] {
  return state.checkin.completions.filter((c) => c.fanId === fanId);
}

/** A fan's claimed rewards, in claim order. */
export function claimsOf(state: State, fanId: string): readonly Claim[] {
  return state.checkin.claims.filter((c) => c.fanId === fanId);
}

/** Points earned, minus what a person cancelled on a fraud flag (B16). */
export function points(state: State, fanId: string): number {
  const earned = state.checkin.completions.reduce((sum, c) => (c.fanId === fanId ? sum + c.pointsAwarded : sum), 0);
  return earned - fraud.cancelledPoints(state, fanId);
}

/** How a quest was completed: a station scan, its 6-character code, the fan's own confirmation, or an approved UGC moment. */
export type AwardVia = 'qr' | 'code' | 'self' | 'ugc';

/**
 * The events that grant a quest's points: its base points, doubled while its zone is under
 * 40% density (§7.2). With `at` (a station) it is a check-in, without it a completion.
 */
export function award(
  state: State,
  ctx: Ctx,
  fanId: string,
  questId: string,
  via: AwardVia,
  at?: { stationId: string; zoneId: string | null },
): NewEvent[] {
  const quest = questById(ctx, questId);
  if (!quest) return [];
  // No zone (an in-app quest, a city station): no density rule applies, so 1×.
  const zoneId = at ? (at.zoneId ?? questZone(quest)) : questZone(quest);
  const density = zoneId === null ? undefined : org.densityByZone(state, ctx)[zoneId];
  const crowd = density === undefined ? 1 : crowdLevel(density).multiplier;
  // A quiet zone and a brand's boost do not stack: the fan gets the higher one.
  const multiplier = Math.max(crowd, partners.boostAt(state, quest.brandId, ctx.festivalNowMs));
  const pointsAwarded = quest.points * multiplier;
  const actor = { kind: 'fan', id: fanId } as const;

  if (at && (via === 'qr' || via === 'code')) {
    return [
      {
        type: 'checkin_recorded',
        actor,
        payload: { fanId, questId, stationId: at.stationId, zoneId, method: via, pointsAwarded, multiplier, fraudFlag: null },
      },
    ];
  }
  return [
    {
      type: 'quest_completed',
      actor,
      payload: { fanId, questId, method: quest.verification === 'schedule' ? 'schedule' : via === 'ugc' ? 'ugc' : 'self', pointsAwarded },
    },
  ];
}

// ─── Helpers ───────────────────────────────────────────────────────────────

const questById = (ctx: Ctx, questId: string) => ctx.content.quests.find((q) => q.id === questId);
const rewardById = (ctx: Ctx, rewardId: string) => ctx.content.rewards.find((r) => r.id === rewardId);
const questZone = (quest: Quest) => (quest.location.kind === 'zone' ? quest.location.zoneId : null);

/** Each station signs with its own secret, derived from the host's one secret. */
export const stationSecret = (secret: string, stationId: string) => `${secret}:${stationId}`;

const inWindow = (quest: Quest, festivalNowMs: number) =>
  quest.window === null ||
  (Date.parse(quest.window.start) <= festivalNowMs && festivalNowMs < Date.parse(quest.window.end));

/** The station's QR quest: the one open now, else the first one. */
function activeQuest(ctx: Ctx, stationId: string): Quest | undefined {
  const quests = ctx.content.quests.filter((q) => q.stationId === stationId && q.verification === 'rotating_qr');
  return quests.find((q) => inWindow(q, ctx.festivalNowMs)) ?? quests[0];
}

function fanOf(actor: Actor): string {
  if (actor.kind !== 'fan' || !actor.id) throw new DomainError('unauthorized', 'A fan session is required.');
  return actor.id;
}

/** Rewards a fan has unlocked: by one quest (`Quest.rewardId`) or by a finished chain. */
function unlockedRewardIds(ctx: Ctx, done: ReadonlySet<string>): Set<string> {
  const ids = new Set<string>();
  for (const quest of ctx.content.quests) if (quest.rewardId && done.has(quest.id)) ids.add(quest.rewardId);
  for (const chain of ctx.content.chains) {
    const progress = chainProgress(ctx, chain.id, done);
    if (progress.total > 0 && progress.done === progress.total) ids.add(chain.rewardId);
  }
  return ids;
}

function chainProgress(ctx: Ctx, chainId: string, done: ReadonlySet<string>) {
  const quests = ctx.content.quests.filter((q) => q.chainId === chainId);
  return { chainId, done: quests.filter((q) => done.has(q.id)).length, total: quests.length };
}

/** A reward's stock minus the claims already handed out. */
export function stockLeft(state: State, reward: Reward): number {
  const redeemed = state.checkin.claims.filter((c) => c.rewardId === reward.id && c.redeemedAtMs !== null).length;
  return Math.max(0, reward.stock - redeemed);
}

/** A 6-character reward code from the host's id source, unused so far. */
function newRewardCode(state: State, ctx: Ctx): string {
  const used = new Set(state.checkin.claims.map((c) => c.code));
  for (;;) {
    const id = ctx.newId();
    let hash = 2166136261;
    let code = '';
    for (let i = 0; i < CODE_LENGTH; i++) {
      for (const ch of `${id}#${i}`) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619) >>> 0;
      code += CODE_ALPHABET[hash % CODE_ALPHABET.length];
    }
    if (!used.has(code)) return code;
  }
}

const isoAt = (ms: number) => new Date(ms).toISOString();

// ─── Commands ──────────────────────────────────────────────────────────────

/** A refused check-in: recorded as an event, then rejected with its code. */
function refuse(fanId: string, stationId: string | null, questId: string | null, code: ErrorCode): Decision<never> {
  return {
    events: [{ type: 'checkin_rejected', actor: { kind: 'fan', id: fanId }, payload: { fanId, stationId, questId, reason: code } }],
    error: new DomainError(code, `Check-in refused: ${code}.`),
  };
}

function checkInAt(state: State, ctx: Ctx, fanId: string, station: Station, via: 'qr' | 'code'): Decision<CheckinResult> {
  const quest = activeQuest(ctx, station.id);
  if (!quest) return refuse(fanId, station.id, null, 'no_active_quest');

  const done = completed(state, fanId);
  if (done.has(quest.id)) return refuse(fanId, station.id, quest.id, 'already_done');
  if (!inWindow(quest, ctx.festivalNowMs)) return refuse(fanId, station.id, quest.id, 'outside_window');
  if (quest.paused) return refuse(fanId, station.id, quest.id, 'quest_paused');
  if (quest.stock !== null) {
    const taken = state.checkin.completions.filter((c) => c.questId === quest.id).length;
    if (taken >= quest.stock) return refuse(fanId, station.id, quest.id, 'out_of_stock');
  }
  // A fan who holds a place gets in even if the zone filled up meanwhile (§7.5).
  const holding = campaign.activeHold(state, ctx, fanId)?.questId === quest.id;
  // One zone for the pause and the points: the station's, else the quest's.
  const zoneId = station.zoneId ?? questZone(quest);
  const density = zoneId === null ? undefined : org.densityByZone(state, ctx)[zoneId];
  if (!holding && density !== undefined && crowdLevel(density).paused) {
    return refuse(fanId, station.id, quest.id, 'quest_paused');
  }
  const refusal = campaign.refusal(state, ctx, fanId, quest.id);
  if (refusal) return refuse(fanId, station.id, quest.id, refusal);

  const events = award(state, ctx, fanId, quest.id, via, { stationId: station.id, zoneId });
  const payload = events[0]!.payload as { pointsAwarded: number; multiplier: number };
  const doneAfter = new Set(done).add(quest.id);
  const unlockedBefore = unlockedRewardIds(ctx, done);
  const newlyUnlocked = [...unlockedRewardIds(ctx, doneAfter)].filter((id) => !unlockedBefore.has(id));
  // The quest's own reward first, then a chain's.
  const unlockedId = newlyUnlocked.includes(quest.rewardId ?? '') ? quest.rewardId! : newlyUnlocked[0];
  const unlocked = unlockedId ? rewardById(ctx, unlockedId) : undefined;

  return {
    events,
    result: {
      questId: quest.id,
      stationId: station.id,
      pointsAwarded: payload.pointsAwarded,
      multiplier: payload.multiplier,
      totalPoints: points(state, fanId) + payload.pointsAwarded,
      chainProgress: quest.chainId ? chainProgress(ctx, quest.chainId, doneAfter) : null,
      rewardUnlocked: unlocked ? { rewardId: unlocked.id, name: unlocked.name } : null,
      fraudFlag: null,
    },
  };
}

const scan: Command<{ token: string }, CheckinResult> = async (state, ctx, actor, { token }) => {
  const fanId = fanOf(actor);
  const stationId = parseStationToken(token)?.stationId ?? null;
  const station = ctx.content.stations.find((s) => s.id === stationId);
  if (!station) return refuse(fanId, null, null, 'invalid_token');
  const check = await verifyStationToken(token, stationSecret(ctx.secret, station.id), ctx.nowMs);
  if (!check.ok) return refuse(fanId, station.id, null, 'invalid_token');
  return checkInAt(state, ctx, fanId, station, 'qr');
};

const code: Command<{ code: string }, CheckinResult> = async (state, ctx, actor, input) => {
  const fanId = fanOf(actor);
  const stations = ctx.content.stations.map((s) => ({ stationId: s.id, secret: stationSecret(ctx.secret, s.id) }));
  const check = await verifyStationCode(input.code, stations, ctx.nowMs);
  const station = check.ok ? ctx.content.stations.find((s) => s.id === check.stationId) : undefined;
  if (!station) return refuse(fanId, null, null, 'invalid_token');
  return checkInAt(state, ctx, fanId, station, 'code');
};

const claimReward: Command<{ rewardId: string }, ClaimRewardResponse> = (state, ctx, actor, { rewardId }) => {
  const fanId = fanOf(actor);
  const reward = rewardById(ctx, rewardId);
  if (!reward) throw new DomainError('not_found', `No reward ${rewardId}.`);
  if (state.checkin.claims.some((c) => c.fanId === fanId && c.rewardId === rewardId)) {
    throw new DomainError('already_claimed', `${reward.name} is already claimed.`);
  }
  if (!unlockedRewardIds(ctx, completed(state, fanId)).has(rewardId)) {
    throw new DomainError('reward_locked', `${reward.name} is still locked.`);
  }
  if (state.checkin.claims.filter((c) => c.rewardId === rewardId).length >= reward.stock) {
    throw new DomainError('out_of_stock', `${reward.name} is out of stock.`);
  }
  const rewardCode = newRewardCode(state, ctx);
  return {
    events: [{ type: 'reward_claimed', actor: { kind: 'fan', id: fanId }, payload: { fanId, rewardId, code: rewardCode } }],
    result: { rewardId, code: rewardCode },
  };
};

const redeemReward: Command<{ code: string }, RedeemResponse> = (state, ctx, actor, input) => {
  if (actor.kind !== 'staff' && actor.kind !== 'organizer') {
    throw new DomainError('forbidden', 'Only the stand validates rewards.');
  }
  const rewardCode = normalizeStationCode(input.code);
  const claim = state.checkin.claims.find((c) => c.code === rewardCode);
  const reward = claim && rewardById(ctx, claim.rewardId);
  if (!claim || !reward) throw new DomainError('not_found', 'No reward has this code.');
  if (claim.redeemedAtMs !== null) throw new DomainError('code_used', `The code was already used (${reward.name}).`);
  return {
    events: [
      {
        type: 'reward_redeemed',
        actor,
        payload: { rewardId: reward.id, code: rewardCode, stationId: actor.kind === 'staff' ? (actor.id ?? null) : null },
      },
    ],
    result: {
      rewardId: reward.id,
      rewardName: reward.name,
      redeemedAt: isoAt(ctx.festivalNowMs),
      nickname: fan.profile(state, claim.fanId)?.nickname ?? null,
      stockLeft: Math.max(0, stockLeft(state, reward) - 1),
    },
  };
};

export const commands = { scan, code, claimReward, redeemReward } satisfies Record<string, Command<any, any>>;

// ─── Queries ───────────────────────────────────────────────────────────────

/** The tablet screen. A public screen shows numbers, no names (the recent list has no fan data). */
const station: Query<{ stationId: string }, StationQrResponse> = async (state, ctx, _actor, { stationId }) => {
  const found = ctx.content.stations.find((s) => s.id === stationId);
  if (!found) throw new DomainError('not_found', `No station ${stationId}.`);
  const signed = await signStationToken(found.id, stationSecret(ctx.secret, found.id), ctx.nowMs);
  const quest = activeQuest(ctx, found.id);
  const recentCheckins = state.checkin.completions
    .filter((c) => c.stationId === found.id)
    .slice(-10)
    .reverse()
    .map((c) => ({
      questId: c.questId,
      festivalTime: isoAt(org.festivalNowMs(state, c.atMs)),
      pointsAwarded: c.pointsAwarded,
    }));
  return {
    url: `/c/${signed.token}`,
    code: signed.code,
    expiresInSec: signed.expiresInSec,
    questId: quest?.id ?? null,
    questTitle: quest?.title ?? null,
    recentCheckins,
  };
};

const rewards: Query<void, RewardView[]> = (state, ctx, actor) => {
  const fanId = fanOf(actor);
  const done = completed(state, fanId);
  const unlocked = unlockedRewardIds(ctx, done);
  return ctx.content.rewards.map((reward) => {
    const claim = state.checkin.claims.find((c) => c.fanId === fanId && c.rewardId === reward.id);
    const chain = ctx.content.chains.find((c) => c.rewardId === reward.id);
    const progress = chain ? chainProgress(ctx, chain.id, done) : null;
    return {
      ...reward,
      status: claim ? (claim.redeemedAtMs !== null ? 'redeemed' : 'claimed') : unlocked.has(reward.id) ? 'unlocked' : 'locked',
      stockLeft: stockLeft(state, reward),
      chain: chain && progress && progress.total > 0 ? { chainId: chain.id, name: chain.name, done: progress.done, total: progress.total } : null,
      code: claim?.code ?? null,
    };
  });
};

export const queries = { station, rewards } satisfies Record<string, Query<any, any>>;
