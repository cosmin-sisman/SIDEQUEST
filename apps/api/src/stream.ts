import type { Festival, SseMessage, StoredEvent } from '@sidequest/contracts';
import { payloadOf } from '@sidequest/domain';
import type { DomainHost } from './domain-host';
import type { FastifyInstance } from './fastify';

/**
 * The public messages a stored event becomes (contracts' sse.ts): ids and public values only.
 * Events with no public meaning (a fan joining, a reward code) become nothing.
 */
export function toMessages(event: StoredEvent, content: Festival): SseMessage[] {
  const { seq } = event;
  const clock = payloadOf(event, 'clock_set');
  if (clock) return [{ seq, type: 'clock', data: clock }];
  const checkin = payloadOf(event, 'checkin_recorded');
  if (checkin) {
    const brandId = content.quests.find((q) => q.id === checkin.questId)?.brandId ?? null;
    const { questId, stationId, zoneId, pointsAwarded } = checkin;
    return [{ seq, type: 'checkin', data: { questId, stationId, zoneId, brandId, pointsAwarded } }];
  }
  const moved = payloadOf(event, 'concert_moved');
  if (moved) return [{ seq, type: 'set_changed', data: moved }];
  const questPlaces = payloadOf(event, 'quest_places_set');
  if (questPlaces) return [{ seq, type: 'places', data: { target: 'quest', id: questPlaces.questId, maxPeople: questPlaces.maxPeople, free: null } }];
  const zonePlaces = payloadOf(event, 'zone_places_set');
  if (zonePlaces) return [{ seq, type: 'places', data: { target: 'zone', id: zonePlaces.zoneId, maxPeople: zonePlaces.maxPeople, free: null } }];
  if (JOURNEY_EVENTS.has(event.type)) return [{ seq, type: 'journey', data: {} }];
  return [];
}

const JOURNEY_EVENTS = new Set(['crew_created', 'crew_joined', 'mates_paired', 'mates_met', 'mate_kept', 'moment_launched', 'moment_joined', 'mood_shared', 'crowd_simulated']);

/** One SSE frame. No `event:` line: the web listens with `onmessage` and reads `type` from the data. */
export const frame = (message: SseMessage) => `id: ${message.seq}\ndata: ${JSON.stringify(message)}\n\n`;

const KEEP_ALIVE_MS = 25_000;

/** GET /api/events: replays what follows `Last-Event-ID` (or `?lastEventId=`), then streams each recorded event. */
export function registerStream(fastify: FastifyInstance, host: DomainHost): void {
  fastify.get('/api/events', async (request, reply) => {
    const query = request.query as { lastEventId?: string };
    // An empty or non-numeric id counts as none: the client starts at the live end.
    const rawLastId = request.headers['last-event-id'] || query.lastEventId;
    const lastSeq = rawLastId ? Number(rawLastId) : Number.NaN;

    reply.hijack();
    const headers = { ...reply.getHeaders(), 'content-type': 'text/event-stream', 'cache-control': 'no-cache', connection: 'keep-alive' };
    reply.raw.writeHead(200, headers as Record<string, string>);

    // Events recorded while the replay reads the log wait here, so the order holds.
    let sentSeq = Number.isFinite(lastSeq) ? lastSeq : Number.POSITIVE_INFINITY;
    let pending: StoredEvent[] | null = [];
    const send = (events: StoredEvent[]) => {
      for (const event of events) {
        if (event.seq <= sentSeq) continue;
        sentSeq = event.seq;
        for (const message of toMessages(event, host.content)) reply.raw.write(frame(message));
      }
    };
    const unsubscribe = host.app.subscribe((events) => (pending ? pending.push(...events) : send(events)));
    const keepAlive = setInterval(() => reply.raw.write(': keep-alive\n\n'), KEEP_ALIVE_MS);
    // The response closes when the client goes away (the request may close once its empty body is read).
    reply.raw.on('close', () => {
      unsubscribe();
      clearInterval(keepAlive);
    });

    reply.raw.write(': connected\n\n');
    const logged = await host.log.all();
    if (Number.isFinite(lastSeq)) send(logged);
    else sentSeq = logged.at(-1)?.seq ?? 0;
    const waiting = pending;
    pending = null;
    send(waiting);
  });
}
