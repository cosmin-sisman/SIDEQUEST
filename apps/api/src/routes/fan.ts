import { CopilotRequest, GetQuestsQuery, InviteActionRequest, NowQuery, PutScheduleRequest, PutZoneRequest } from '@sidequest/contracts';
import type { copilot } from '@sidequest/domain';
import { domainFn, get, post, put } from './route';

type CopilotDraft = copilot.CopilotDraft;

export const fanRoutes = [
  get('/api/festival', 'public', 'org', 'festival'),
  // Now through the artist slice, which records the artist quests it recommends (§10.1).
  // The query may carry the copilot's intent (§11.1); without one, Now is as before.
  get('/api/now', 'fan', 'artist', 'now', { query: NowQuery }),
  // The fan's sentence as an intent: a model through the AI layer, else the domain's keyword reading (F16).
  post('/api/copilot', 'fan', 'fan', 'copilot', {
    body: CopilotRequest,
    call: async (app, actor, input, ai) => {
      const { intent, sets } = (await domainFn(app, 'fan', 'copilot')(actor, input)) as CopilotDraft;
      return ai.copilotIntent({ text: (input as CopilotRequest).text, sets, keywords: intent });
    },
  }),
  get('/api/quests', 'fan', 'fan', 'quests', { query: GetQuestsQuery }),
  get('/api/me/schedule', 'fan', 'fan', 'schedule'),
  get('/api/me/chains', 'fan', 'fan', 'chains'),
  put('/api/me/schedule', 'fan', 'fan', 'setSchedule', { body: PutScheduleRequest }),
  put('/api/me/zone', 'fan', 'fan', 'setZone', { body: PutZoneRequest }),
  // Closes a moved-concert banner (B15).
  post('/api/me/notices/:concertId/dismiss', 'fan', 'fan', 'dismissNotice'),
  post('/api/quests/:questId/start', 'fan', 'campaign', 'startQuest'),
  post('/api/quests/:questId/cancel', 'fan', 'campaign', 'cancelQuest'),
  post('/api/quests/:questId/complete', 'fan', 'fan', 'completeQuest'),
  post('/api/invites/:waveId', 'fan', 'campaign', 'answerInvite', { body: InviteActionRequest }),
];
