import { CampaignRequest, PatchQuestRequest, PatchZoneRequest } from '@sidequest/contracts';
import { get, patch, post } from './route';

export const campaignRoutes = [
  patch('/api/admin/zones/:zoneId', ['organizer'], 'campaign', 'patchZone', { body: PatchZoneRequest }),
  patch('/api/admin/quests/:questId', ['organizer'], 'campaign', 'patchQuest', { body: PatchQuestRequest }),
  post('/api/admin/quests/:questId/campaign', ['organizer'], 'campaign', 'setCampaign', { body: CampaignRequest }),
  get('/api/admin/flow', ['organizer'], 'campaign', 'flow'),
  get('/api/admin/overview', ['organizer'], 'campaign', 'overview'),
];
