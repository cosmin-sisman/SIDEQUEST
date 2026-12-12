import { aurora } from '@sidequest/content';
import type { FanRecap } from '@sidequest/contracts';
import { domainFn, get } from './route';

/** The background's mood: the artist's genres, or the festival night. Never a person. */
const mood = (recap: FanRecap) => {
  const genres = aurora.artists.find((a) => a.id === recap.artistId)?.genres ?? [];
  return genres.length > 0 ? `${genres.join(' and ')} music energy` : 'a summer night under the stars';
};

export const fanRecapRoutes = [
  // The domain picks the approved, consented moments; the API lets the AI layer choose, order and caption them (#75).
  get('/api/artists/:artistId/fan-recap', ['artist', 'organizer'], 'fanRecap', 'artistFanRecap', {
    call: async (app, actor, input, ai) => {
      const recap = (await domainFn(app, 'fanRecap', 'artistFanRecap')(actor, input)) as FanRecap;
      return ai.fanRecap(recap, mood(recap));
    },
  }),
  get('/api/org/fan-recap', ['organizer'], 'fanRecap', 'festivalFanRecap', {
    call: async (app, actor, input, ai) => {
      const recap = (await domainFn(app, 'fanRecap', 'festivalFanRecap')(actor, input)) as FanRecap;
      return ai.fanRecap(recap, mood(recap));
    },
  }),
];
