// The fan slice: tastes, zone, schedule, the Now and Quests views. Owner: the fan slice.
import type {
  Actor,
  ConcertNotice,
  CopilotIntent,
  ErrorCode,
  Festival,
  NowItem,
  NowResponse,
  PausedQuest,
  Quest,
  QuestPhase,
  QuestView,
  StoredEvent,
  UnavailableReason,
} from '@sidequest/contracts';
import { crowdLevel, planNow, type PlanReason, type PlannerQuest, type WalkMatrix } from '@sidequest/engine';
import * as campaign from './campaign';
import * as checkin from './checkin';
import * as copilot from './copilot';
import { DomainError, newEvent, payloadOf, type Command, type Ctx, type NewEvent, type Query, type ReduceCtx } from './kernel';
import * as org from './org';
import * as partners from './partners';
import type { State } from './state';

export type FanProfile = {
  nickname: string;
  zoneId: string | null;
  genres: string[];
  favoriteIds: string[];
  scheduleSetIds: string[];
  isAdult: boolean;
};

export type FanState = {
  /** Fan ids in join order. */
  ids: string[];
  byId: Record<string, FanProfile>;
  /** Per fan, the "moved" banners closed, as `concertId@<start epoch ms>` (a later move shows again). */
  dismissed: Record<string, string[]>;
};

export const initial: FanState = { ids: [], byId: {}, dismissed: {} };

/** Keyed by the instant, so the same start written with another offset still matches. */
const noticeKey = (concertId: string, start: string) => `${concertId}@${Date.parse(start)}`;

const update = (state: FanState, fanId: string, change: Partial<FanProfile>): FanState => {
  const current = state.byId[fanId];
  return current ? { ...state, byId: { ...state.byId, [fanId]: { ...current, ...change } } } : state;
};

export function reduce(state: FanState, event: StoredEvent, _ctx: ReduceCtx): FanState {
  const joined = payloadOf(event, 'fan_joined');
  if (joined) {
    const profile: FanProfile = {
      nickname: joined.nickname,
      zoneId: null,
      genres: [],
      favoriteIds: [],
      scheduleSetIds: [],
      isAdult: false,
    };
    return { ...state, ids: [...state.ids, joined.fanId], byId: { ...state.byId, [joined.fanId]: profile } };
  }
  const closed = payloadOf(event, 'notice_dismissed');
  if (closed) {
    const keys = state.dismissed[closed.fanId] ?? [];
    return { ...state, dismissed: { ...state.dismissed, [closed.fanId]: [...keys, noticeKey(closed.concertId, closed.start)] } };
  }
  const tastes = payloadOf(event, 'fan_tastes_set');
  if (tastes) return update(state, tastes.fanId, { genres: tastes.genres, favoriteIds: tastes.artistIds, isAdult: tastes.isAdult });
  const zone = payloadOf(event, 'fan_zone_set');
  if (zone) return update(state, zone.fanId, { zoneId: zone.zoneId });
  const schedule = payloadOf(event, 'schedule_set');
  if (schedule) return update(state, schedule.fanId, { scheduleSetIds: schedule.concertIds });
  return state;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** The fan behind the actor, or an `unauthorized` refusal. */
function fanOf(state: State, actor: Actor): { fanId: string; profile: FanProfile } {
  const fanId = actor.kind === 'fan' ? actor.id : undefined;
  const found = fanId ? state.fan.byId[fanId] : undefined;
  if (!fanId || !found) throw new DomainError('unauthorized', 'Join the festival first');
  return { fanId, profile: found };
}

/** The demo scenarios: a zone pair missing from the walking table takes 10 minutes. */
const DEFAULT_WALK_MIN = 10;

/** A full walking matrix over every zone, so the planner never meets an unknown pair. */
function walkMatrix(content: Festival): WalkMatrix {
  const matrix: Record<string, Record<string, number>> = {};
  for (const a of content.zones) {
    matrix[a.id] = {};
    for (const b of content.zones) {
      matrix[a.id]![b.id] =
        a.id === b.id ? 0 : (content.walkMinutes[a.id]?.[b.id] ?? content.walkMinutes[b.id]?.[a.id] ?? DEFAULT_WALK_MIN);
    }
  }
  return matrix;
}

const zoneOf = (quest: Quest): string | null => (quest.location.kind === 'zone' ? quest.location.zoneId : null);

/** "22:00" in the festival's own time zone. */
function clockText(ms: number, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone }).format(ms);
}

/**
 * The reasons as text (`NowItem.reasons` is a list of strings). Templates of §6.4; the numbers
 * come from the planner.
 */
function reasonText(reason: PlanReason, walkMin: number, ctx: Ctx, concerts: Map<string, { artist: string; startMs: number }>): string {
  switch (reason.code) {
    case 'fits_before_set': {
      const set = concerts.get(reason.setId);
      return set
        ? `${walkMin} min walk, in time for ${set.artist} (${clockText(set.startMs, ctx.content.timezone)})`
        : `${walkMin} min walk`;
    }
    case 'double_points':
      return `${reason.multiplier}× points: quiet zone right now`;
    case 'matches_genre':
      return `Your kind of music: ${reason.genres.join(', ')}`;
    case 'favorite': {
      const name =
        ctx.content.artists.find((a) => a.id === reason.id)?.name ?? ctx.content.brands.find((b) => b.id === reason.id)?.name;
      return name ? `You follow ${name}` : 'One of your favourites';
    }
    case 'near_you':
      return `${reason.walkMin} min from you`;
  }
}

/**
 * The zones that are full now and the crowd quests that opened because of it: a quest marked
 * `whenCrowded` is on only while some other zone is full and its own zone has room.
 */
function crowdNow(state: State, ctx: Ctx): { fullZoneIds: string[]; open: ReadonlySet<string> } {
  const density = org.densityByZone(state, ctx);
  const full = new Set(ctx.content.zones.filter((z) => crowdLevel(density[z.id] ?? 0).paused).map((z) => z.id));
  const open = full.size === 0 ? [] : ctx.content.quests.filter((q) => q.whenCrowded && !full.has(zoneOf(q) ?? ''));
  return { fullZoneIds: [...full], open: new Set(open.map((q) => q.id)) };
}

/** Why the fan cannot start or check in on the quest now; `null` when they can. */
function unavailableReason(state: State, ctx: Ctx, fanId: string, profile: FanProfile, quest: Quest): UnavailableReason | null {
  if (quest.window) {
    const start = Date.parse(quest.window.start);
    const end = Date.parse(quest.window.end);
    if (ctx.festivalNowMs < start || ctx.festivalNowMs >= end) return 'outside_window';
  }
  if (quest.stock !== null && quest.stock <= 0) return 'out_of_stock';
  if (quest.minAge >= 18 && !profile.isAdult) return 'too_young';
  // Closed again once the crowd has gone, except for a fan already on the way.
  const onTheWay = campaign.activeHold(state, ctx, fanId)?.questId === quest.id;
  if (quest.whenCrowded && !onTheWay && !crowdNow(state, ctx).open.has(quest.id)) return 'outside_window';
  const zoneId = zoneOf(quest);
  if (zoneId && crowdLevel(org.densityByZone(state, ctx)[zoneId] ?? 0).paused) return 'zone_full';
  const refusal = campaign.refusal(state, ctx, fanId, quest.id);
  if (refusal === 'no_places') return 'no_places';
  if (refusal === 'quest_paused') return 'organizer';
  return null;
}

// ─── Views ───────────────────────────────────────────────────────────────────

export type ChainView = {
  chainId: string;
  name: string;
  phase: QuestPhase;
  rewardId: string;
  rewardName: string | null;
  done: number;
  total: number;
};

export type CompleteResult = {
  questId: string;
  stationId: string | null;
  pointsAwarded: number;
  multiplier: number;
  totalPoints: number;
  chainProgress: { chainId: string; done: number; total: number } | null;
  rewardUnlocked: { rewardId: string; name: string } | null;
  fraudFlag: null;
};

function chains(state: State, ctx: Ctx, fanId: string): ChainView[] {
  const done = checkin.completed(state, fanId);
  return ctx.content.chains.map((chain) => {
    const quests = ctx.content.quests.filter((q) => q.chainId === chain.id);
    return {
      chainId: chain.id,
      name: chain.name,
      phase: chain.phase,
      rewardId: chain.rewardId,
      rewardName: ctx.content.rewards.find((r) => r.id === chain.rewardId)?.name ?? null,
      done: quests.filter((q) => done.has(q.id)).length,
      total: quests.length,
    };
  });
}

function questViews(state: State, ctx: Ctx, fanId: string, profile: FanProfile, phase?: QuestPhase): QuestView[] {
  const done = checkin.completed(state, fanId);
  const hold = campaign.activeHold(state, ctx, fanId);
  const density = org.densityByZone(state, ctx);
  const crowd = crowdNow(state, ctx);
  return ctx.content.quests
    .filter((quest) => !phase || quest.phase === phase)
    // A crowd quest the fan did or is on its way to stays listed after the crowd has gone.
    .filter((quest) => !quest.whenCrowded || crowd.open.has(quest.id) || done.has(quest.id) || hold?.questId === quest.id)
    .map((quest) => {
      const zoneId = zoneOf(quest);
      const multiplier = Math.max(zoneId ? crowdLevel(density[zoneId] ?? 0).multiplier : 1, partners.boostAt(state, quest.brandId, ctx.festivalNowMs));
      const started = hold?.questId === quest.id;
      return {
        ...quest,
        status: done.has(quest.id) ? 'completed' : started ? 'started' : 'available',
        unavailableReason: done.has(quest.id) ? null : unavailableReason(state, ctx, fanId, profile, quest),
        multiplier,
        pointsShown: quest.points * multiplier,
        placesLeft: campaign.placesLeft(state, ctx, quest.id),
        holdUntil: started && hold ? new Date(hold.holdUntilMs).toISOString() : null,
      } satisfies QuestView;
    });
}

/**
 * B15: the concerts the organizer moved that this fan cares about (in the schedule, or a followed
 * artist), from the programme's start to the current one, unless the fan closed that banner.
 */
function notices(state: State, ctx: Ctx, fanId: string, profile: FanProfile): ConcertNotice[] {
  const closed = new Set(state.fan.dismissed[fanId] ?? []);
  return ctx.content.concerts.flatMap((concert) => {
    const move = state.org.moved[concert.id];
    // Compared as instants: the console may write the same time with another offset.
    if (!move || Date.parse(move.start) === Date.parse(concert.start)) return [];
    if (!profile.scheduleSetIds.includes(concert.id) && !profile.favoriteIds.includes(concert.artistId)) return [];
    if (closed.has(noticeKey(concert.id, move.start))) return [];
    return [
      {
        concertId: concert.id,
        artistName: ctx.content.artists.find((a) => a.id === concert.artistId)?.name ?? concert.artistId,
        stageName: ctx.content.stages.find((s) => s.id === concert.stageId)?.name ?? concert.stageId,
        from: concert.start,
        to: move.start,
      },
    ];
  });
}

function now(state: State, ctx: Ctx, fanId: string, profile: FanProfile, intent: CopilotIntent | null): NowResponse {
  const { content } = ctx;
  const concerts = org.concerts(state, ctx);
  const density = org.densityByZone(state, ctx);
  const done = checkin.completed(state, fanId);
  const stageZone = new Map(content.stages.map((s) => [s.id, s.zoneId]));
  const artistName = (id: string) => content.artists.find((a) => a.id === id)?.name ?? id;
  const setInfo = new Map(concerts.map((c) => [c.id, { artist: artistName(c.artistId), startMs: Date.parse(c.start) }]));
  const hold = campaign.activeHold(state, ctx, fanId);
  const crowd = crowdNow(state, ctx);

  const base = {
    generatedAt: new Date(ctx.nowMs).toISOString(),
    festivalTime: new Date(ctx.festivalNowMs).toISOString(),
    speed: state.org.clock?.speed ?? 1,
    zoneId: profile.zoneId,
    activeQuest: hold ? { questId: hold.questId, holdUntil: new Date(hold.holdUntilMs).toISOString() } : null,
    invite: campaign.invite(state, ctx, fanId),
    personalized: profile.genres.length + profile.favoriteIds.length > 0,
    notices: notices(state, ctx, fanId, profile),
    ...(crowd.fullZoneIds.length > 0 ? { crowd: { fullZoneIds: crowd.fullZoneIds, questIds: [...crowd.open].filter((id) => !done.has(id)) } } : {}),
    ...(intent ? { copilot: { intent, understood: copilot.understood(intent, copilot.upcomingSets(state, ctx), content.timezone) } } : {}),
  };
  if (!profile.zoneId) return { ...base, nextConcert: null, items: [], paused: [] };

  // Quests the organizer stopped or that have no places left: shown under Paused, never planned.
  const paused: PausedQuest[] = [];
  const planned: PlannerQuest[] = [];
  for (const quest of content.quests) {
    const zoneId = zoneOf(quest);
    if (quest.phase !== 'festival' || !zoneId || done.has(quest.id)) continue;
    // Crowd quests have their own place on Now (`crowd`); the top 3 stays the fan's plan.
    if (quest.whenCrowded) continue;
    if (quest.stock !== null && quest.stock <= 0) continue;
    if (quest.minAge >= 18 && !profile.isAdult) continue;
    const refusal = campaign.refusal(state, ctx, fanId, quest.id);
    if (refusal === 'no_places' || refusal === 'quest_paused') {
      paused.push({ questId: quest.id, zoneId, reason: refusal === 'no_places' ? 'no_places' : 'organizer' });
      continue;
    }
    planned.push({
      questId: quest.id,
      zoneId,
      points: quest.points,
      durationMin: quest.durationMin,
      tags: quest.tags,
      ...(quest.brandId ? { brandId: quest.brandId } : {}),
      ...(quest.artistId ? { artistId: quest.artistId } : {}),
      ...(quest.brandId ? { category: content.brands.find((b) => b.id === quest.brandId)?.category } : {}),
      ...(quest.window ? { windowStartMs: Date.parse(quest.window.start), windowEndMs: Date.parse(quest.window.end) } : {}),
    });
  }

  // The fan's plan: the sets they scheduled, and the sets of the artists they follow (a fan who
  // joined for Nova Kairo plans around her set before adding anything to the schedule).
  // A set the fan asked the copilot for joins the plan too.
  const sets = concerts
    .filter((c) => profile.scheduleSetIds.includes(c.id) || profile.favoriteIds.includes(c.artistId) || c.id === intent?.mustAttendSetId)
    .map((c) => ({ setId: c.id, stageZoneId: stageZone.get(c.stageId) ?? profile.zoneId!, startMs: Date.parse(c.start) }));

  const result = planNow({
    nowMs: ctx.festivalNowMs,
    fan: { zoneId: profile.zoneId, genres: profile.genres, favoriteIds: profile.favoriteIds },
    sets,
    quests: planned,
    densityByZone: density,
    walk: walkMatrix(content),
    ...(intent
      ? {
          intent: {
            ...(intent.minutes !== null ? { minutes: intent.minutes } : {}),
            wants: intent.wants,
            ...(intent.mustAttendSetId !== null ? { mustAttendSetId: intent.mustAttendSetId } : {}),
            ...(intent.maxWalkMin !== null ? { maxWalkMin: intent.maxWalkMin } : {}),
          },
        }
      : {}),
  });
  // The matrix is complete, so the planner cannot meet an unknown pair.
  if (!result.ok) throw new DomainError('internal', `No walking time from ${result.error.from} to ${result.error.to}`);
  const { plan } = result;

  const titleOf = new Map(content.quests.map((q) => [q.id, q]));
  const items: NowItem[] = plan.items.map((item) => {
    const quest = titleOf.get(item.questId)!;
    return {
      questId: item.questId,
      title: quest.title,
      zoneId: item.zoneId,
      brandId: quest.brandId,
      points: item.points,
      multiplier: item.multiplier,
      pointsShown: item.pointsShown,
      walkMin: item.walkMin,
      slackMin: item.slackMin === null ? null : Math.floor(item.slackMin),
      score: item.score,
      reasons: item.reasons.map((reason) => reasonText(reason, item.walkMin, ctx, setInfo)),
    };
  });

  const next = plan.nextSet ? concerts.find((c) => c.id === plan.nextSet!.setId) : undefined;
  const nextStage = next ? content.stages.find((s) => s.id === next.stageId) : undefined;
  return {
    ...base,
    nextConcert:
      next && plan.nextSet
        ? {
            concertId: next.id,
            artistName: artistName(next.artistId),
            stageId: next.stageId,
            stageName: nextStage?.name ?? next.stageId,
            start: next.start,
            walkMin: plan.nextSet.walkMin,
          }
        : null,
    items,
    paused: [...plan.paused, ...paused],
  };
}

/** The error a refused "Done" answers with, per reason the quest is unavailable. */
const REFUSAL: Record<UnavailableReason, ErrorCode> = {
  outside_window: 'outside_window',
  out_of_stock: 'out_of_stock',
  too_young: 'too_young',
  zone_full: 'quest_paused',
  organizer: 'quest_paused',
  no_places: 'no_places',
};

// ─── Queries and commands ────────────────────────────────────────────────────

export const queries = {
  /** GET /api/now, optionally with the copilot's intent (§11.1). */
  now: (state, ctx, actor, input: { intent?: CopilotIntent } | void) => {
    const { fanId, profile } = fanOf(state, actor);
    const intent = input?.intent && !copilot.isEmptyIntent(input.intent) ? input.intent : null;
    return now(state, ctx, fanId, profile, intent);
  },
  /** POST /api/copilot without a model: the keyword reading of the fan's sentence, and the sets it chose from. */
  copilot: (state, ctx, actor, input: { text: string }): copilot.CopilotDraft => {
    fanOf(state, actor);
    const sets = copilot.upcomingSets(state, ctx);
    return { intent: copilot.parseIntent(input.text, sets), sets };
  },
  /** GET /api/quests?phase= */
  quests: (state, ctx, actor, input: { phase?: QuestPhase }) => {
    const { fanId, profile } = fanOf(state, actor);
    return questViews(state, ctx, fanId, profile, input.phase);
  },
  /** GET /api/me/schedule: the concerts the fan marked, and the zone they said they are in. */
  schedule: (state, _ctx, actor, _input: void) => {
    const { profile } = fanOf(state, actor);
    return { concertIds: profile.scheduleSetIds, zoneId: profile.zoneId };
  },
  /** GET /api/me/chains: each chain with this fan's progress. */
  chains: (state, ctx, actor, _input: void) => chains(state, ctx, fanOf(state, actor).fanId),
} satisfies Record<string, Query<any, any>>;

/** Finishes `questId` through checkin.award, the only place that grants points. */
function finishQuest(state: State, ctx: Ctx, fanId: string, quest: Quest): { events: NewEvent[]; result: CompleteResult } {
  const events = checkin.award(state, ctx, fanId, quest.id, 'self');
  const awarded = events.reduce((sum, e) => {
    const points = (e.payload as { pointsAwarded?: unknown }).pointsAwarded;
    return sum + (typeof points === 'number' ? points : 0);
  }, 0);
  const multiplier = (events[0]?.payload as { multiplier?: unknown } | undefined)?.multiplier;
  const chain = quest.chainId ? ctx.content.chains.find((c) => c.id === quest.chainId) : undefined;
  const chainQuests = chain ? ctx.content.quests.filter((q) => q.chainId === chain.id) : [];
  const doneAfter = new Set([...checkin.completed(state, fanId), quest.id]);
  const chainDone = chainQuests.filter((q) => doneAfter.has(q.id)).length;
  const unlockedId = chain && chainDone === chainQuests.length ? chain.rewardId : quest.rewardId;
  const unlocked = unlockedId ? ctx.content.rewards.find((r) => r.id === unlockedId) : undefined;
  return {
    events,
    result: {
      questId: quest.id,
      stationId: null,
      pointsAwarded: awarded,
      multiplier: typeof multiplier === 'number' ? multiplier : 1,
      totalPoints: checkin.points(state, fanId) + awarded,
      chainProgress: chain ? { chainId: chain.id, done: chainDone, total: chainQuests.length } : null,
      rewardUnlocked: unlocked ? { rewardId: unlocked.id, name: unlocked.name } : null,
      fraudFlag: null,
    },
  };
}

export const commands = {
  /** POST /api/me/notices/{concertId}/dismiss: closes the "moved" banner of the concert's current start (B15). */
  dismissNotice: (state, ctx, actor, input: { concertId: string }) => {
    const { fanId } = fanOf(state, actor);
    const concert = org.concerts(state, ctx).find((c) => c.id === input.concertId);
    if (!concert) throw new DomainError('not_found', `Unknown concert ${input.concertId}`);
    return {
      events: [newEvent('notice_dismissed', actor, { fanId, concertId: concert.id, start: concert.start })],
      result: { concertId: concert.id },
    };
  },

  /** PUT /api/me/zone */
  setZone: (state, ctx, actor, input: { zoneId: string; source?: 'manual' | 'gps' }) => {
    const { fanId } = fanOf(state, actor);
    if (!ctx.content.zones.some((z) => z.id === input.zoneId)) throw new DomainError('not_found', `Unknown zone ${input.zoneId}`);
    return {
      events: [newEvent('fan_zone_set', actor, { fanId, zoneId: input.zoneId, source: input.source ?? 'manual' })],
      result: { zoneId: input.zoneId, source: input.source ?? 'manual' },
    };
  },

  /**
   * PUT /api/me/schedule: the full list. When it reaches a `schedule` quest's target (5
   * concerts), that quest completes through checkin.award.
   */
  setSchedule: (state, ctx, actor, input: { concertIds: string[] }) => {
    const { fanId } = fanOf(state, actor);
    const known = new Set(org.concerts(state, ctx).map((c) => c.id));
    const concertIds = [...new Set(input.concertIds)].filter((id) => known.has(id));
    const events: NewEvent[] = [newEvent('schedule_set', actor, { fanId, concertIds })];
    const done = checkin.completed(state, fanId);
    let completed: CompleteResult | null = null;
    for (const quest of ctx.content.quests) {
      if (quest.verification !== 'schedule' || done.has(quest.id)) continue;
      if (concertIds.length < (quest.verificationTarget ?? Infinity)) continue;
      const outcome = finishQuest(state, ctx, fanId, quest);
      events.push(...outcome.events);
      completed = outcome.result;
    }
    return { events, result: { concertIds, completed } };
  },

  /** POST /api/quests/{id}/complete: the fan's "Done" on a self-confirmed quest. */
  completeQuest: (state, ctx, actor, input: { questId: string }) => {
    const { fanId, profile } = fanOf(state, actor);
    const quest = ctx.content.quests.find((q) => q.id === input.questId);
    if (!quest) throw new DomainError('not_found', `Unknown quest ${input.questId}`);
    if (quest.verification !== 'self') throw new DomainError('forbidden', 'This quest is confirmed at its station');
    if (checkin.completed(state, fanId).has(quest.id)) throw new DomainError('already_done', 'You already did this quest');
    const blocked = unavailableReason(state, ctx, fanId, profile, quest);
    if (blocked) throw new DomainError(REFUSAL[blocked], `This quest cannot be done now: ${blocked}`);
    return finishQuest(state, ctx, fanId, quest);
  },
} satisfies Record<string, Command<any, any>>;

// ─── Selectors ───────────────────────────────────────────────────────────────

export function profile(state: State, fanId: string): FanProfile | null {
  return state.fan.byId[fanId] ?? null;
}

/** Every joined fan, in join order. */
export function ids(state: State): string[] {
  return state.fan.ids;
}


