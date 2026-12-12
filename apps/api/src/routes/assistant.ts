import { CampaignObjectiveRequest } from '@sidequest/contracts';
import type { assistant } from '@sidequest/domain';
import { domainFn, get, post } from './route';

/** The brand's campaign assistant (F17): the brand proposes, the organizer approves or dismisses. */
export const assistantRoutes = [
  // The domain gives the facts and templates; the AI layer drafts; the domain checks, estimates and records.
  post('/api/brands/:brandId/campaign-proposals', ['brand', 'organizer'], 'assistant', 'propose', {
    body: CampaignObjectiveRequest,
    call: async (app, actor, input, ai) => {
      const context = (await domainFn(app, 'assistant', 'context')(actor, input)) as assistant.CampaignContext;
      const drafted = await ai.campaignProposals({ objective: String(input.objective), context });
      return domainFn(app, 'assistant', 'propose')(actor, { ...input, ...drafted });
    },
  }),
  get('/api/brands/:brandId/campaign-proposals', ['brand', 'organizer'], 'assistant', 'mine'),
  get('/api/admin/editor/proposals', ['organizer'], 'assistant', 'pending'),
  post('/api/admin/editor/proposals/:proposalId/approve', ['organizer'], 'assistant', 'approve'),
  post('/api/admin/editor/proposals/:proposalId/dismiss', ['organizer'], 'assistant', 'dismiss'),
];
