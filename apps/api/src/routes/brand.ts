import type { BrandStats } from '@sidequest/contracts';
import { domainFn, get } from './route';

export const brandRoutes = [
  // The domain computes the numbers; the API adds the AI summary of them (#20).
  get('/api/brands/:brandId/stats', ['brand', 'organizer'], 'brand', 'stats', {
    call: async (app, actor, input, ai) => {
      const stats = (await domainFn(app, 'brand', 'stats')(actor, input)) as BrandStats;
      return { ...stats, aiSummary: await ai.brandSummary(stats) };
    },
  }),
];
