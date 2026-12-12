// The organizer's quest editor (scenario B5). Quests are the festival content plus what the
// organizer adds and changes, recorded as events. `list` is the one place that merges them: the
// kernel hands its result to every reader as `ctx.content.quests`, so no reader reads the
// shipped content's quests directly.
import type {
  Actor,
  CreateQuestRequest,
  EditorQuest,
  Festival,
  Quest,
  StoredEvent,
  UpdateQuestRequest,
} from '@sidequest/contracts';
import * as campaign from './campaign';
import { DomainError, newEvent, payloadOf, type Command, type NewEvent, type Query, type ReduceCtx } from './kernel';
import type { State } from './state';

type QuestPatch = Partial<Pick<Quest, 'title' | 'points' | 'window' | 'paused'>>;

export interface QuestsState {
  /** Quests the organizer added, in order. */
  created: Quest[];
  /** The organizer's changes per quest id, newest value per field. */
  patches: Record<string, QuestPatch>;
}

export const initial: QuestsState = { created: [], patches: {} };

export function reduce(state: QuestsState, event: StoredEvent, _ctx: ReduceCtx): QuestsState {
  const created = payloadOf(event, 'quest_created');
  if (created) return { ...state, created: [...state.created, created.quest] };
  const updated = payloadOf(event, 'quest_updated');
  if (updated) {
    const { questId, ...patch } = updated;
    return { ...state, patches: { ...state.patches, [questId]: { ...state.patches[questId], ...patch } } };
  }
  return state;
}

/** Every quest as everyone sees it now: the content's and the organizer's, with the organizer's changes. */
export function list(state: Pick<State, 'quests'>, content: Festival): Quest[] {
  const { created, patches } = state.quests;
  return [...content.quests, ...created].map((q) => (patches[q.id] ? { ...q, ...patches[q.id] } : q));
}

/** The quest a visit request describes: at a zone, with a QR check-in at its station or "I did it" without one. */
export function questFrom(input: CreateQuestRequest, id: string): Quest {
  return {
    id,
    phase: 'festival',
    type: input.type,
    brandId: input.brandId,
    artistId: null,
    title: input.title,
    description: input.description,
    location: { kind: 'zone', zoneId: input.zoneId },
    stationId: input.stationId,
    points: input.points,
    durationMin: input.durationMin,
    tags: [],
    window: input.window,
    stock: null,
    minAge: input.minAge ?? 0,
    verification: input.stationId === null ? 'self' : 'rotating_qr',
    verificationTarget: null,
    chainId: null,
    rewardId: input.rewardId,
  };
}

function requireOrganizer(actor: Actor): void {
  if (actor.kind !== 'organizer') throw new DomainError('forbidden', 'Only the organizer can edit quests');
}

function row(state: State, quest: Quest): EditorQuest {
  const created = state.quests.created.some((q) => q.id === quest.id);
  return { quest, maxPeople: campaign.placesLimit(state, quest.id), source: created ? 'organizer' : 'content' };
}

/** The fields an edit sends, without the ones left out. */
function patchOf(input: UpdateQuestRequest): QuestPatch {
  const patch: QuestPatch = {};
  if (input.title !== undefined) patch.title = input.title;
  if (input.points !== undefined) patch.points = input.points;
  if (input.window !== undefined) patch.window = input.window;
  if (input.paused !== undefined) patch.paused = input.paused;
  return patch;
}

export const queries = {
  /** GET /api/admin/editor/quests */
  list: (state, ctx, actor) => {
    requireOrganizer(actor);
    return ctx.content.quests.map((q) => row(state, q));
  },
} satisfies Record<string, Query<any, any>>;

export const commands = {
  /** POST /api/admin/editor/quests: a visit quest at a zone; a station means a QR check-in, none means "I did it". */
  createQuest: (state, ctx, actor, input: CreateQuestRequest) => {
    requireOrganizer(actor);
    const { content } = ctx;
    if (!content.zones.some((z) => z.id === input.zoneId)) throw new DomainError('bad_request', `No zone ${input.zoneId}`);
    if (input.stationId !== null) {
      const station = content.stations.find((s) => s.id === input.stationId);
      if (!station) throw new DomainError('bad_request', `No station ${input.stationId}`);
      if (station.zoneId !== null && station.zoneId !== input.zoneId) {
        throw new DomainError('bad_request', `Station ${station.id} is not in zone ${input.zoneId}`);
      }
    }
    if (input.brandId !== null && !content.brands.some((b) => b.id === input.brandId)) {
      throw new DomainError('bad_request', `No brand ${input.brandId}`);
    }
    if (input.rewardId !== null && !content.rewards.some((r) => r.id === input.rewardId)) {
      throw new DomainError('bad_request', `No reward ${input.rewardId}`);
    }

    const quest = questFrom(input, `q-${ctx.newId()}`);
    const events: NewEvent[] = [newEvent('quest_created', actor, { quest })];
    if (input.maxPeople !== null) events.push(newEvent('quest_places_set', actor, { questId: quest.id, maxPeople: input.maxPeople }));
    const result: EditorQuest = { quest, maxPeople: input.maxPeople, source: 'organizer' };
    return { events, result };
  },

  /** PATCH /api/admin/editor/quests/{id}: title, points, window, pause and place limit; only what is sent changes. */
  updateQuest: (state, ctx, actor, input: UpdateQuestRequest & { questId: string }) => {
    requireOrganizer(actor);
    const quest = ctx.content.quests.find((q) => q.id === input.questId);
    if (!quest) throw new DomainError('not_found', `No quest ${input.questId}`);

    const patch = patchOf(input);
    const events: NewEvent[] = [];
    if (Object.keys(patch).length > 0) events.push(newEvent('quest_updated', actor, { questId: quest.id, ...patch }));
    if (input.maxPeople !== undefined) events.push(newEvent('quest_places_set', actor, { questId: quest.id, maxPeople: input.maxPeople }));
    const maxPeople = input.maxPeople !== undefined ? input.maxPeople : campaign.placesLimit(state, quest.id);
    const result: EditorQuest = { quest: { ...quest, ...patch }, maxPeople, source: row(state, quest).source };
    return { events, result };
  },
} satisfies Record<string, Command<any, any>>;
