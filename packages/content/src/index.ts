import type { Festival } from '@sidequest/contracts';
import { artists } from './artists';
import { asks } from './asks';
import { brands } from './brands';
import { chains } from './chains';
import { chapters } from './chapters';
import { concerts } from './concerts';
import { ideas } from './ideas';
import { quests } from './quests';
import { rewards } from './rewards';
import { stages } from './stages';
import { stations } from './stations';
import { alleys, walkMinutes } from './walk';
import { zones } from './zones';

/** Aurora 2027, the invented festival of the demo (demo scenarios §1). Each entity kind lives in its own file. */
export const aurora: Festival = {
  id: 'aurora',
  name: 'Aurora 2027',
  timezone: 'Europe/Bucharest',
  // Saturday 14:00 to Monday 03:00 (festival.csv); concerts on Saturday and Sunday.
  days: ['2027-07-10', '2027-07-11'],
  // The demo opens on Saturday 21:20: Ostra already plays, Nova Kairo starts in 40 minutes.
  demoOpensAt: '2027-07-10T21:20:00+03:00',
  zones,
  stages,
  stations,
  brands,
  artists,
  concerts,
  quests: quests.map((q) => (asks[q.id] ? { ...q, asks: asks[q.id] } : q)),
  rewards,
  chains,
  walkMinutes,
  alleys,
  chapters,
  ideas,
};

export { artists, brands, chains, chapters, concerts, quests, rewards, stages, stations, walkMinutes, alleys, zones };
