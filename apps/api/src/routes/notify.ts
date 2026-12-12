import { AskBroadcastRequest, BroadcastDraft, DecideBroadcastRequest, NotificationPrefs, SendBroadcastRequest } from '@sidequest/contracts';
import { get, post, put } from './route';

/** Messages to fans (F21): the festival sends, a brand or an artist asks, the fan has one list. */
export const notifyRoutes = [
  get('/api/org/broadcasts', ['organizer'], 'notify', 'board'),
  post('/api/org/broadcasts', ['organizer'], 'notify', 'send', { body: SendBroadcastRequest }),
  post('/api/org/broadcasts/reach', ['organizer'], 'notify', 'reach', { body: BroadcastDraft.pick({ kind: true, audience: true, push: true }) }),
  post('/api/org/broadcasts/:broadcastId/decide', ['organizer'], 'notify', 'decide', { body: DecideBroadcastRequest }),
  post('/api/org/broadcasts/:broadcastId/stop', ['organizer'], 'notify', 'stop'),

  get('/api/brands/:brandId/broadcasts', ['brand', 'organizer'], 'notify', 'asked'),
  post('/api/brands/:brandId/broadcasts', ['brand'], 'notify', 'ask', { body: AskBroadcastRequest }),
  get('/api/artists/:artistId/broadcasts', ['artist', 'organizer'], 'notify', 'asked'),
  post('/api/artists/:artistId/broadcasts', ['artist'], 'notify', 'ask', { body: AskBroadcastRequest }),

  get('/api/me/notifications', 'fan', 'notify', 'inbox'),
  put('/api/me/notifications', 'fan', 'notify', 'setPrefs', { body: NotificationPrefs }),
  post('/api/me/notifications/read', 'fan', 'notify', 'read'),
  post('/api/me/notifications/:itemId/open', 'fan', 'notify', 'open'),
];
