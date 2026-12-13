import { BrandPage, CampaignDraft, DecideRequest, PatchBrandPolicyRequest, RequestBoostRequest, SendMessageRequest } from '@sidequest/contracts';
import { domainFn, get, patch, post } from './route';

/** A brand asks; the festival decides (spec §10.4). */
export const partnerRoutes = [
  get('/api/brand-pages', 'public', 'partners', 'pages'),

  get('/api/brands/:brandId/admin', ['brand', 'organizer'], 'partners', 'admin'),
  post('/api/brands/:brandId/quest-requests', ['brand'], 'assistant', 'propose', {
    body: CampaignDraft,
    call: (app, actor, { brandId, ...draft }) => domainFn(app, 'assistant', 'propose')(actor, { brandId, objective: '', drafts: [draft], source: 'brand' }),
  }),
  post('/api/brands/:brandId/boosts', ['brand'], 'partners', 'requestBoost', { body: RequestBoostRequest }),
  post('/api/brands/:brandId/page', ['brand'], 'partners', 'sendPage', { body: BrandPage }),
  post('/api/brands/:brandId/messages', ['brand', 'organizer'], 'partners', 'sendMessage', { body: SendMessageRequest }),

  get('/api/org/brands', ['organizer'], 'partners', 'list'),
  patch('/api/org/brands/:brandId', ['organizer'], 'partners', 'setPolicy', { body: PatchBrandPolicyRequest }),
  post('/api/org/brands/:brandId/page/decide', ['organizer'], 'partners', 'decidePage', { body: DecideRequest }),
  post('/api/org/boosts/:boostId/decide', ['organizer'], 'partners', 'decideBoost', { body: DecideRequest }),
];
