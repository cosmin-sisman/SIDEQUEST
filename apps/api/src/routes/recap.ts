import type { NightRecap } from '@sidequest/contracts';
import { domainFn, get } from './route';

export const recapRoutes = [
  // The domain gathers the facts of the fan's night; the API asks the AI layer for the titles (F14, #56).
  get('/api/me/recap', 'fan', 'recap', 'mine', {
    call: async (app, actor, input, ai) => ai.nightRecap((await domainFn(app, 'recap', 'mine')(actor, input)) as NightRecap),
  }),
];
