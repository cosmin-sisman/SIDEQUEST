// A brand inside the festival (spec §10.4, Brand 01–11): its limits and what it may see, its boosts,
// its page in the fan app, and its messages with the festival. A brand only asks: the festival
// decides, and only the festival writes to fans.
import type {
  Actor,
  Boost,
  BrandAdmin,
  BrandMessage,
  BrandPage,
  BrandPageState,
  BrandPolicy,
  DecideRequest,
  PartnerRow,
  PatchBrandPolicyRequest,
  PublicBrandPages,
  Quest,
  RequestBoostRequest,
  SendMessageRequest,
  StoredEvent,
} from '@sidequest/contracts';
import * as access from './access';
import { DomainError, newEvent, payloadOf, type Command, type Ctx, type Query, type ReduceCtx } from './kernel';
import * as fan from './fan';
import * as org from './org';
import { BRAND_PAGES, LIVE_FESTIVAL } from './platform-seed';
import type { State } from './state';

type StoredMessage = Omit<BrandMessage, 'who'> & { brandId: string; actor: Actor };
export interface PartnersState {
  /** What the festival changed per brand; the rest comes from the contract's limits. */
  policies: Record<string, PatchBrandPolicyRequest>;
  boosts: Boost[];
  pages: Record<string, BrandPageState>;
  messages: StoredMessage[];
}

const NO_PAGE: BrandPageState = { live: null, draft: null, status: null, reason: null };
export const initial: PartnersState = {
  policies: {},
  boosts: [],
  pages: Object.fromEntries(Object.entries(BRAND_PAGES).map(([id, live]) => [id, { ...NO_PAGE, live }])),
  messages: [],
};

export function reduce(state: PartnersState, event: StoredEvent, _ctx: ReduceCtx): PartnersState {
  const policy = payloadOf(event, 'brand_policy_set');
  if (policy) return { ...state, policies: { ...state.policies, [policy.brandId]: { ...state.policies[policy.brandId], ...policy.patch } } };
  const asked = payloadOf(event, 'boost_requested');
  if (asked) return { ...state, boosts: [...state.boosts, asked.boost] };
  const boost = payloadOf(event, 'boost_decided');
  if (boost) {
    const { boostId, approved, reason, start } = boost;
    return { ...state, boosts: state.boosts.map((b) => (b.id === boostId ? { ...b, start, status: approved ? 'approved' : 'rejected', reason } : b)) };
  }
  const sent = payloadOf(event, 'brand_page_sent');
  if (sent) {
    const live = state.pages[sent.brandId]?.live ?? null;
    return { ...state, pages: { ...state.pages, [sent.brandId]: { live, draft: sent.page, status: 'waiting', reason: null } } };
  }
  const page = payloadOf(event, 'brand_page_decided');
  if (page) {
    const { live, draft } = state.pages[page.brandId]!;
    const next: BrandPageState = page.approved
      ? { live: draft, draft: null, status: 'approved', reason: null }
      : { live, draft, status: 'rejected', reason: page.reason };
    return { ...state, pages: { ...state.pages, [page.brandId]: next } };
  }
  const message = payloadOf(event, 'brand_message_sent');
  if (message) {
    const { messageId, brandId, from, text } = message;
    return { ...state, messages: [...state.messages, { id: messageId, brandId, from, text, at: event.at, actor: event.actor }] };
  }
  return state;
}

// ─── Selectors ───────────────────────────────────────────────────────────────

const ALL_STATS: BrandPolicy['stats'] = ['funnel', 'hours', 'segments', 'rewards', 'boosts'];

/** What the brand may do: the festival's own choice, else the contract's limit. */
export function policyOf(state: State, brandId: string): BrandPolicy {
  const { questsPerBrand, boostsPerBrand } = access.limitsOf(state.access);
  return { questsMax: questsPerBrand, boostsMax: boostsPerBrand, stats: ALL_STATS, ...state.partners.policies[brandId] };
}

/** The brand's festival quests fans can do: the ones its contract counts. */
export const liveQuests = (ctx: Ctx, brandId: string): Quest[] => ctx.content.quests.filter((q) => q.brandId === brandId && q.phase === 'festival' && !q.paused);

/** Throws when the brand already has every quest its contract allows. */
export function requireQuestRoom(state: State, ctx: Ctx, brandId: string): void {
  const { questsMax } = policyOf(state, brandId);
  if (liveQuests(ctx, brandId).length >= questsMax) {
    throw new DomainError('limit_reached', `This brand already has ${questsMax} quests live, all its contract allows.`);
  }
}

/** The approved boost of a brand at festival time `atMs`, as points multiplier; 1 without one. */
export function boostAt(state: State, brandId: string | null, atMs: number): number {
  if (!brandId) return 1;
  const running = state.partners.boosts.filter((b) => b.brandId === brandId && b.status === 'approved' && Date.parse(b.start) <= atMs && atMs < Date.parse(b.end));
  return Math.max(1, ...running.map((b) => b.multiplier));
}

/** What waits for the festival, over all brands. */
export function waiting(state: State): { quests: number; boosts: number; pages: number } {
  return {
    quests: state.assistant.proposals.filter((p) => p.status === 'proposed').length,
    boosts: state.partners.boosts.filter((b) => b.status === 'waiting').length,
    pages: Object.values(state.partners.pages).filter((p) => p.status === 'waiting').length,
  };
}

/** Who checked in at the brand's stands, one entry per check-in. */
export function visitorsOf(state: State, ctx: Ctx, brandId: string): string[] {
  const stands = new Set(ctx.content.stations.filter((s) => s.brandId === brandId).map((s) => s.id));
  return state.checkin.completions.filter((c) => c.stationId !== null && stands.has(c.stationId)).map((c) => c.fanId);
}

// ─── Who is asking ───────────────────────────────────────────────────────────

function brandOf(ctx: Ctx, brandId: string) {
  const brand = ctx.content.brands.find((b) => b.id === brandId);
  if (!brand) throw new DomainError('not_found', `No brand ${brandId}`);
  return brand;
}

/** The side of the table the caller sits on for this brand; anyone else is refused. */
function sideOf(state: State, ctx: Ctx, actor: Actor, brandId: string): 'brand' | 'festival' {
  brandOf(ctx, brandId);
  const festivalId = access.membershipOf(state.access, actor)?.festivalId;
  if (festivalId === null || festivalId === LIVE_FESTIVAL) {
    if (actor.kind === 'brand' && actor.id === brandId) return 'brand';
    if (actor.kind === 'organizer' && access.can(state.access, actor, 'partners.view')) return 'festival';
  }
  throw new DomainError('forbidden', 'This belongs to another brand.');
}

function requireBrand(state: State, ctx: Ctx, actor: Actor, brandId: string): void {
  if (sideOf(state, ctx, actor, brandId) !== 'brand') throw new DomainError('forbidden', 'Only the brand asks for this; the festival answers.');
}
function requireFestival(actor: Actor): void {
  if (actor.kind !== 'organizer') throw new DomainError('forbidden', 'Only the festival decides this.');
}

// ─── Queries ─────────────────────────────────────────────────────────────────

/** GET /api/brands/{brandId}/admin */
const admin: Query<{ brandId: string }, BrandAdmin> = (state, ctx, actor, { brandId }) => {
  const side = sideOf(state, ctx, actor, brandId);
  const sees = (what: 'brand_boosts' | 'brand_page' | 'brand_messages') => side === 'festival' || access.can(state.access, actor, `${what}.view`);
  const density = org.densityByZone(state, ctx);
  const stations = ctx.content.stations.filter((s) => s.brandId === brandId);
  const questIds = new Set(ctx.content.quests.filter((q) => q.brandId === brandId).map((q) => q.id));
  return {
    brandId,
    name: brandOf(ctx, brandId).name,
    policy: policyOf(state, brandId),
    quests: { live: liveQuests(ctx, brandId).length, waiting: state.assistant.proposals.filter((p) => p.brandId === brandId && p.status === 'proposed').length },
    boosts: sees('brand_boosts') ? state.partners.boosts.filter((b) => b.brandId === brandId).toReversed() : [],
    boostMultiplier: state.access.settings.boostMultiplier,
    page: sees('brand_page') ? (state.partners.pages[brandId] ?? NO_PAGE) : NO_PAGE,
    messages: sees('brand_messages')
      ? state.partners.messages.filter((m) => m.brandId === brandId).map(({ brandId: _b, actor: by, ...m }) => ({ ...m, who: access.nameOf(state.access, ctx.content, by) }))
      : [],
    stands: stations.flatMap((s) => (s.zoneId ? [{ stationId: s.id, name: s.name, zoneId: s.zoneId, rho: density[s.zoneId] ?? 0 }] : [])),
    moments: state.ugc.submissions
      .filter((s) => s.status === 'approved' && s.consent.brand && (questIds.has(s.questId) || stations.some((x) => x.id === s.anchor.stationId)))
      .toReversed()
      .map((s) => ({
        submissionId: s.submissionId,
        mediaId: s.mediaId,
        kind: s.kind,
        questTitle: ctx.content.quests.find((q) => q.id === s.questId)?.title ?? s.questId,
        nickname: fan.profile(state, s.fanId)?.nickname ?? null,
        stationName: ctx.content.stations.find((x) => x.id === s.anchor.stationId)?.name ?? null,
        at: new Date(org.festivalNowMs(state, s.atMs)).toISOString(),
      })),
  };
};

/** GET /api/org/brands */
const list: Query<void, PartnerRow[]> = (state, ctx, actor) => {
  requireFestival(actor);
  return ctx.content.brands.map((brand) => {
    const visitors = visitorsOf(state, ctx, brand.id);
    return {
      brandId: brand.id,
      name: brand.name,
      category: brand.category,
      policy: policyOf(state, brand.id),
      questsLive: liveQuests(ctx, brand.id).length,
      checkins: visitors.length,
      people: new Set(visitors).size,
      waiting: {
        quests: state.assistant.proposals.filter((p) => p.brandId === brand.id && p.status === 'proposed').length,
        boosts: state.partners.boosts.filter((b) => b.brandId === brand.id && b.status === 'waiting').length,
        page: state.partners.pages[brand.id]?.status === 'waiting' ? 1 : 0,
        unanswered: state.partners.messages.filter((m) => m.brandId === brand.id).at(-1)?.from === 'brand' ? 1 : 0,
      },
    };
  });
};

/** GET /api/brand-pages (public): what fans read on a brand's quests. */
const pages: Query<void, PublicBrandPages> = (state) =>
  Object.entries(state.partners.pages).flatMap(([brandId, page]) => (page.live ? [{ brandId, ...page.live }] : []));

export const queries = { admin, list, pages } satisfies Record<string, Query<any, any>>;

// ─── Commands ────────────────────────────────────────────────────────────────

/** PATCH /api/org/brands/{brandId}: a festival shares less than its contract allows, never more. */
const setPolicy: Command<PatchBrandPolicyRequest & { brandId: string }, BrandPolicy> = (state, ctx, actor, { brandId, ...patch }) => {
  requireFestival(actor);
  brandOf(ctx, brandId);
  const { questsPerBrand, boostsPerBrand } = access.limitsOf(state.access);
  if ((patch.questsMax ?? 0) > questsPerBrand || (patch.boostsMax ?? 0) > boostsPerBrand) {
    throw new DomainError('limit_reached', `The festival's contract allows ${questsPerBrand} quests and ${boostsPerBrand} boosts per brand.`);
  }
  return { events: Object.keys(patch).length > 0 ? [newEvent('brand_policy_set', actor, { brandId, patch })] : [], result: { ...policyOf(state, brandId), ...patch } };
};

const HOUR = 60 * 60_000;
/** POST /api/brands/{brandId}/boosts: more points at the brand's quests for a few hours, if the festival agrees. */
const requestBoost: Command<RequestBoostRequest & { brandId: string }, Boost> = (state, ctx, actor, { brandId, start, hours, note }) => {
  requireBrand(state, ctx, actor, brandId);
  const from = Date.parse(start);
  const to = from + hours * HOUR;
  if (to <= ctx.festivalNowMs) throw new DomainError('bad_request', 'These hours have already passed.');
  const mine = state.partners.boosts.filter((b) => b.brandId === brandId && b.status !== 'rejected');
  const { boostsMax } = policyOf(state, brandId);
  if (mine.length >= boostsMax) throw new DomainError('limit_reached', `Your contract allows ${boostsMax} boosts.`);
  if (mine.some((b) => Date.parse(b.start) < to && from < Date.parse(b.end))) throw new DomainError('bad_request', 'You already have a boost in these hours.');
  const boost: Boost = {
    id: `b-${ctx.newId()}`,
    brandId,
    start: new Date(from).toISOString(),
    end: new Date(to).toISOString(),
    multiplier: state.access.settings.boostMultiplier,
    note,
    status: 'waiting',
    reason: null,
  };
  return { events: [newEvent('boost_requested', actor, { boost })], result: boost };
};

/** POST /api/org/boosts/{boostId}/decide */
const decideBoost: Command<DecideRequest & { boostId: string }, Boost> = (state, ctx, actor, { boostId, approved, reason }) => {
  requireFestival(actor);
  const boost = state.partners.boosts.find((b) => b.id === boostId);
  if (!boost) throw new DomainError('not_found', `No boost ${boostId}`);
  if (boost.status !== 'waiting') throw new DomainError('already_done', `This boost was already ${boost.status}.`);
  if (approved && Date.parse(boost.end) <= ctx.festivalNowMs) throw new DomainError('bad_request', 'These hours have already passed.');
  const why = approved ? null : reason || null;
  // Points double from the yes on, not from the hour the brand asked for.
  const start = approved ? new Date(Math.max(Date.parse(boost.start), ctx.festivalNowMs)).toISOString() : boost.start;
  return { events: [newEvent('boost_decided', actor, { boostId, approved, reason: why, start })], result: { ...boost, start, status: approved ? 'approved' : 'rejected', reason: why } };
};

/** POST /api/brands/{brandId}/page */
const sendPage: Command<BrandPage & { brandId: string }, null> = (state, ctx, actor, { brandId, headline, story }) => {
  requireBrand(state, ctx, actor, brandId);
  return { events: [newEvent('brand_page_sent', actor, { brandId, page: { headline, story } })], result: null };
};

/** POST /api/org/brands/{brandId}/page/decide */
const decidePage: Command<DecideRequest & { brandId: string }, null> = (state, _ctx, actor, { brandId, approved, reason }) => {
  requireFestival(actor);
  if (state.partners.pages[brandId]?.status !== 'waiting') throw new DomainError('already_done', 'No page waits for an answer.');
  return { events: [newEvent('brand_page_decided', actor, { brandId, approved, reason: approved ? null : reason || null })], result: null };
};

/** POST /api/brands/{brandId}/messages: one conversation per brand, between the brand's people and the festival's. */
const sendMessage: Command<SendMessageRequest & { brandId: string }, null> = (state, ctx, actor, { brandId, text }) => {
  const from = sideOf(state, ctx, actor, brandId);
  if (!access.can(state.access, actor, from === 'brand' ? 'brand_messages.create' : 'partners.edit')) throw new DomainError('forbidden', 'Your role does not write messages.');
  return { events: [newEvent('brand_message_sent', actor, { messageId: `m-${ctx.newId()}`, brandId, from, text })], result: null };
};

export const commands = { setPolicy, requestBoost, decideBoost, sendPage, decidePage, sendMessage } satisfies Record<string, Command<any, any>>;
