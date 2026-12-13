// The brand's campaign assistant (F17, spec §11). A brand writes an objective; a model (in the API)
// or a template drafts 3 quests; this slice checks each draft against the rules, estimates it with
// the crowd simulator (SIMULATION) and records the proposals. Only the organizer turns one into a
// quest, through the quest editor's createQuest. Nothing publishes itself.
import type {
  Actor,
  Brand,
  CampaignDraft,
  CampaignEstimate,
  CampaignProposal,
  EditorQuest,
  Festival,
  Quest,
  StoredEvent,
} from '@sidequest/contracts';
import { simulateEvening } from '@sidequest/engine';
import * as checkin from './checkin';
import { DomainError, newEvent, payloadOf, type Command, type Ctx, type Query, type ReduceCtx } from './kernel';
import * as partners from './partners';
import * as quests from './quests';
import { SIM_SCENARIO, simInput } from './sim';
import type { State } from './state';

export interface AssistantState {
  /** Every proposal, oldest first, with its latest decision. */
  proposals: CampaignProposal[];
}

export const initial: AssistantState = { proposals: [] };

export function reduce(state: AssistantState, event: StoredEvent, _ctx: ReduceCtx): AssistantState {
  const proposed = payloadOf(event, 'campaign_proposed');
  if (proposed) return { proposals: [...state.proposals, ...proposed.proposals] };
  const decided = payloadOf(event, 'campaign_proposal_decided');
  if (decided) {
    return {
      proposals: state.proposals.map((p) =>
        p.id === decided.proposalId ? { ...p, status: decided.decision, questId: decided.questId } : p,
      ),
    };
  }
  return state;
}

// ─── What a draft may use ────────────────────────────────────────────────────

/** What the assistant may draft from for one brand: the facts a model is given, and the templates. */
export type CampaignContext = {
  brand: Brand;
  /** The brand's own stations; a station quest must use one of these. */
  stations: { id: string; name: string; zoneId: string }[];
  zones: { id: string; name: string }[];
  /** Rewards the brand may give (its own and the festival's), with what is left. */
  rewards: { id: string; name: string; stockLeft: number }[];
  /** A window must sit inside these festival hours. */
  festival: { opens: string; closes: string; timezone: string; offset: string; now: string };
  /** 3 drafts from the brand's category, used when no model answers. */
  templates: CampaignDraft[];
};

const HOUR_MS = 3_600_000;

/** The festival's local UTC offset, e.g. `+03:00`, read from the time the demo opens at. */
const offsetOf = (content: Festival) => content.demoOpensAt.slice(19).replace(/^\.\d+/, '') || 'Z';

/** The festival's hours: from the first day 00:00 to 06:00 after the last day, festival time. */
function festivalHours(content: Festival): { opens: string; closes: string } {
  const offset = offsetOf(content);
  const first = content.days[0]!;
  const last = content.days[content.days.length - 1]!;
  const opens = `${first}T00:00:00${offset}`;
  const closes = new Date(Date.parse(`${last}T00:00:00${offset}`) + 30 * HOUR_MS).toISOString();
  return { opens, closes };
}

/** `hh:00` on the day the demo opens, or the next day for an hour before 06:00 (night hours). */
function demoHour(content: Festival, hour: number): string {
  const day = content.demoOpensAt.slice(0, 10);
  const base = Date.parse(`${day}T00:00:00${offsetOf(content)}`);
  return new Date(base + (hour < 6 ? hour + 24 : hour) * HOUR_MS).toISOString();
}

/**
 * "between 15 and 18", "15-18", "15:00 to 18:00": the next such window that has not ended at
 * festival time `nowMs` (the demo day, else a day later); otherwise Sat 16:00 → Mon 02:00.
 */
function windowFromObjective(content: Festival, objective: string, nowMs: number): NonNullable<Quest['window']> {
  const m = objective.match(/\b([01]?\d|2[0-3])(?::00)?\s*(?:-|–|to|and|until)\s*([01]?\d|2[0-3])(?::00)?\b/i);
  if (m) {
    const startMs = Date.parse(demoHour(content, Number(m[1])));
    const endMs = Date.parse(demoHour(content, Number(m[2])));
    const shift = endMs <= nowMs ? 24 * HOUR_MS : 0;
    if (endMs > startMs) return { start: new Date(startMs + shift).toISOString(), end: new Date(endMs + shift).toISOString() };
  }
  return { start: demoHour(content, 16), end: new Date(Date.parse(demoHour(content, 2)) + 24 * HOUR_MS).toISOString() };
}

/** "200 prizes", "200 rewards": how many places the brand wants to give; capped by the reward's stock. */
function placesFromObjective(objective: string): number | null {
  const m = objective.match(/\b(\d{1,5})\s*(?:prizes?|rewards?|gifts?|places?|people)\b/i);
  return m ? Number(m[1]) : null;
}

type Template = { title: string; description: string };
/** Three quest ideas per brand category; `{brand}` is the brand's name. */
const TEMPLATES: Record<string, [Template, Template, Template]> = {
  drinks: [
    { title: 'Taste the new {brand} flavour', description: 'Scan the QR at the {brand} stand and try the new flavour.' },
    { title: 'Cool down at {brand} between sets', description: 'Come to the {brand} stand between two sets and scan the QR.' },
    { title: 'Toast with your crew at {brand}', description: 'Bring a friend to the {brand} stand area and confirm you were there.' },
  ],
  food: [
    { title: 'Try the festival special at {brand}', description: 'Scan the QR at {brand} and taste the special of the night.' },
    { title: 'Late bite at {brand}', description: 'Drop by {brand} after the headliner and scan the QR.' },
    { title: 'Share a plate at {brand}', description: 'Share a plate with your crew near {brand} and confirm it.' },
  ],
  telecom: [
    { title: 'Charge up at {brand}', description: 'Charge your phone at the {brand} stand and scan the QR.' },
    { title: 'Test the {brand} network', description: 'Run a speed test at the {brand} stand and scan the QR.' },
    { title: 'Find the {brand} lounge', description: 'Find the {brand} lounge and confirm you were there.' },
  ],
  audio: [
    { title: 'Listen to a set on {brand} headphones', description: 'Put on {brand} headphones at the stand for one full track and scan the QR.' },
    { title: 'Sound check at {brand}', description: 'Compare two {brand} headphones at the stand and scan the QR.' },
    { title: 'Silent minute with {brand}', description: 'Take a quiet minute in the {brand} area and confirm you were there.' },
  ],
};
const DEFAULT_TEMPLATES: [Template, Template, Template] = [
  { title: 'Visit the {brand} stand', description: 'Come to the {brand} stand and scan the QR.' },
  { title: 'Between sets at {brand}', description: 'Drop by {brand} between two sets and scan the QR.' },
  { title: 'Find {brand} with your crew', description: 'Find the {brand} area with a friend and confirm you were there.' },
];

/**
 * Three drafts without a model: a station visit with the brand's reward, a shorter one worth more
 * points, and a self-confirmed visit in the zone. The window and the places come from the objective
 * when it names them.
 */
export function templateDrafts(context: Omit<CampaignContext, 'templates'>, content: Festival, objective: string): CampaignDraft[] {
  const { brand, stations, zones, rewards } = context;
  const station = stations[0] ?? null;
  const zoneId = station?.zoneId ?? zones[0]?.id;
  if (!zoneId) throw new DomainError('bad_request', 'The festival has no zone to place a quest in');
  const reward = rewards.find((r) => r.stockLeft > 0 && content.rewards.find((x) => x.id === r.id)?.brandId === brand.id) ?? null;
  const asked = placesFromObjective(objective);
  const places = asked === null ? null : reward ? Math.min(asked, reward.stockLeft) : asked;
  const window = windowFromObjective(content, objective, Date.parse(context.festival.now));
  const fill = (s: string) => s.replaceAll('{brand}', brand.name);
  const [a, b, c] = TEMPLATES[brand.category] ?? DEFAULT_TEMPLATES;
  const minAge = brand.isAlcohol ? 18 : 0;
  const base = { type: 'visit' as const, zoneId, window, minAge } satisfies Partial<CampaignDraft>;
  return [
    { ...base, title: fill(a.title), description: fill(a.description), stationId: station?.id ?? null, points: 50, durationMin: 10, maxPeople: places, rewardId: reward?.id ?? null },
    { ...base, title: fill(b.title), description: fill(b.description), stationId: station?.id ?? null, points: 80, durationMin: 5, maxPeople: places, rewardId: null },
    { ...base, title: fill(c.title), description: fill(c.description), stationId: null, points: 30, durationMin: 10, maxPeople: null, rewardId: null },
  ];
}

export function contextOf(state: State, ctx: Ctx, brandId: string, objective: string): CampaignContext {
  const { content } = ctx;
  const brand = content.brands.find((b) => b.id === brandId);
  if (!brand) throw new DomainError('not_found', `No brand ${brandId}`);
  const stations = content.stations.flatMap((s) => (s.brandId === brandId && s.zoneId ? [{ id: s.id, name: s.name, zoneId: s.zoneId }] : []));
  const rewards = content.rewards
    .filter((r) => r.brandId === null || r.brandId === brandId)
    .map((r) => ({ id: r.id, name: r.name, stockLeft: checkin.stockLeft(state, r) }));
  const zones = content.zones.map((z) => ({ id: z.id, name: z.name }));
  const now = new Date(ctx.festivalNowMs).toISOString();
  const festival = { ...festivalHours(content), timezone: content.timezone, offset: offsetOf(content), now };
  const base = { brand, stations, zones, rewards, festival };
  return { ...base, templates: templateDrafts(base, content, objective) };
}

// ─── The rules ───────────────────────────────────────────────────────────────

/** The rules a draft breaks, in the organizer's words; none means it can be approved. */
export function problemsOf(draft: CampaignDraft, context: CampaignContext): string[] {
  const problems: string[] = [];
  const { brand } = context;
  if (!context.zones.some((z) => z.id === draft.zoneId)) problems.push(`Zone ${draft.zoneId} does not exist.`);
  if (draft.stationId !== null) {
    const station = context.stations.find((s) => s.id === draft.stationId);
    if (!station) problems.push(`Station ${draft.stationId} is not one of ${brand.name}'s stations.`);
    else if (station.zoneId !== draft.zoneId) problems.push(`${station.name} is not in zone ${draft.zoneId}.`);
  }
  if (draft.rewardId !== null) {
    const reward = context.rewards.find((r) => r.id === draft.rewardId);
    if (!reward) problems.push(`Reward ${draft.rewardId} is not available to ${brand.name}.`);
    else if (reward.stockLeft === 0) problems.push(`${reward.name} is out of stock.`);
    else if (draft.maxPeople !== null && draft.maxPeople > reward.stockLeft) {
      problems.push(`${draft.maxPeople} places but only ${reward.stockLeft} ${reward.name} left.`);
    }
  }
  if (brand.isAlcohol && draft.minAge !== 18) problems.push(`${brand.name} sells alcohol: the quest must be 18+.`);
  if (draft.window) {
    const { opens, closes } = context.festival;
    if (Date.parse(draft.window.start) < Date.parse(opens) || Date.parse(draft.window.end) > Date.parse(closes)) {
      problems.push('The window is outside the festival hours.');
    } else if (Date.parse(draft.window.end) <= Date.parse(context.festival.now)) {
      problems.push('The window has already ended.');
    }
  }
  return problems;
}

type Span = { from: string; to: string };

/** Longer windows are estimated over the demo's evening, so an estimate stays under a second or two. */
const MAX_SPAN_MS = 8 * HOUR_MS;

/** The hours an estimate simulates (named in the estimate): the draft's window, or the demo's evening. */
function spanOf(draft: CampaignDraft): Span {
  const w = draft.window;
  return w && Date.parse(w.end) - Date.parse(w.start) <= MAX_SPAN_MS ? { from: w.start, to: w.end } : SIM_SCENARIO;
}

const brandVisitsIn = (content: Festival, span: Span, brandId: string) =>
  simulateEvening({ ...simInput(content, span), nudges: true, compliance: SIM_SCENARIO.headline }).visitsByBrand[brandId] ?? 0;

/**
 * The brand's visits over the draft's hours with the draft live, against the same hours without it
 * (same seed). `baseline` caches the runs without it, one per span.
 */
function estimateOf(content: Festival, brandId: string, draft: CampaignDraft, baseline: Map<string, number>): CampaignEstimate {
  const span = spanOf(draft);
  const key = `${span.from}|${span.to}`;
  if (!baseline.has(key)) baseline.set(key, brandVisitsIn(content, span, brandId));
  const quest: Quest = quests.questFrom({ ...draft, brandId }, 'q-proposal');
  const brandVisits = brandVisitsIn({ ...content, quests: [...content.quests, quest] }, span, brandId);
  return { label: 'SIMULATION', from: span.from, to: span.to, brandVisits, extraVisits: brandVisits - baseline.get(key)! };
}

function requireBrand(actor: Actor, brandId: string): void {
  if (actor.kind === 'organizer') return;
  if (actor.kind === 'brand' && actor.id === brandId) return;
  throw new DomainError('forbidden', 'This assistant belongs to another brand');
}

function requireOrganizer(actor: Actor): void {
  if (actor.kind !== 'organizer') throw new DomainError('forbidden', 'Only the organizer decides on proposals');
}

/** Newest batch first; a batch keeps the order it was drafted in (sort is stable). */
const newestFirst = (list: CampaignProposal[]) => [...list].sort((a, b) => Date.parse(b.proposedAt) - Date.parse(a.proposedAt));

export const queries = {
  /** What a model may draft from (the API's prompt) and the templates (its fallback, and mock mode's answer). */
  context: (state, ctx, actor, input: { brandId: string; objective: string }) => {
    requireBrand(actor, input.brandId);
    return contextOf(state, ctx, input.brandId, input.objective);
  },
  /** GET /api/brands/{brandId}/campaign-proposals */
  mine: (state, _ctx, actor, input: { brandId: string }) => {
    requireBrand(actor, input.brandId);
    return newestFirst(state.assistant.proposals.filter((p) => p.brandId === input.brandId));
  },
  /** GET /api/admin/editor/proposals: what waits for the organizer. */
  pending: (state, _ctx, actor) => {
    requireOrganizer(actor);
    return newestFirst(state.assistant.proposals.filter((p) => p.status === 'proposed'));
  },
} satisfies Record<string, Query<any, any>>;

export const commands = {
  /**
   * POST /api/brands/{brandId}/campaign-proposals: records the drafts as proposals, each with its
   * problems and its SIMULATION estimate. Without drafts (mock mode, or no model), the templates.
   */
  propose: (
    state,
    ctx,
    actor,
    input: { brandId: string; objective: string; drafts?: CampaignDraft[]; source?: CampaignProposal['source'] },
  ) => {
    requireBrand(actor, input.brandId);
    partners.requireQuestRoom(state, ctx, input.brandId);
    const context = contextOf(state, ctx, input.brandId, input.objective);
    const drafts = input.drafts ?? context.templates;
    const source = input.drafts ? (input.source ?? 'ai') : 'template';
    const baseline = new Map<string, number>();
    const proposedAt = new Date(ctx.nowMs).toISOString();
    const proposals: CampaignProposal[] = drafts.map((draft) => ({
      id: `p-${ctx.newId()}`,
      brandId: input.brandId,
      objective: input.objective,
      source,
      draft,
      problems: problemsOf(draft, context),
      estimate: estimateOf(ctx.content, input.brandId, draft, baseline),
      status: 'proposed',
      questId: null,
      proposedAt,
    }));
    return { events: [newEvent('campaign_proposed', actor, { proposals })], result: proposals };
  },

  /** POST /api/admin/editor/proposals/{id}/approve: the proposal becomes a quest, through the quest editor. */
  approve: (state, ctx, actor, input: { proposalId: string }) => {
    requireOrganizer(actor);
    const proposal = pendingProposal(state, input.proposalId);
    partners.requireQuestRoom(state, ctx, proposal.brandId);
    // The rules again, on today's stock: claims redeemed since the proposal count.
    const problems = problemsOf(proposal.draft, contextOf(state, ctx, proposal.brandId, proposal.objective));
    if (problems.length > 0) throw new DomainError('bad_request', `This proposal breaks a rule: ${problems[0]}`);
    const created = quests.commands.createQuest(state, ctx, actor, { ...proposal.draft, brandId: proposal.brandId });
    const decided = newEvent('campaign_proposal_decided', actor, { proposalId: proposal.id, decision: 'approved', questId: created.result.quest.id });
    return { events: [...created.events, decided], result: created.result satisfies EditorQuest };
  },

  /** POST /api/admin/editor/proposals/{id}/dismiss */
  dismiss: (state, _ctx, actor, input: { proposalId: string }) => {
    requireOrganizer(actor);
    const proposal = pendingProposal(state, input.proposalId);
    const decided = newEvent('campaign_proposal_decided', actor, { proposalId: proposal.id, decision: 'dismissed', questId: null });
    return { events: [decided], result: { ...proposal, status: 'dismissed' as const } };
  },
} satisfies Record<string, Command<any, any>>;

function pendingProposal(state: State, proposalId: string): CampaignProposal {
  const proposal = state.assistant.proposals.find((p) => p.id === proposalId);
  if (!proposal) throw new DomainError('not_found', `No proposal ${proposalId}`);
  if (proposal.status !== 'proposed') throw new DomainError('already_done', `Proposal ${proposalId} was already ${proposal.status}`);
  return proposal;
}
