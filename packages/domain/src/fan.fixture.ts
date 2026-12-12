// A small Aurora for the fan slice's tests and for the web mock host until @sidequest/content
// lands (#10). Numbers from the demo scenarios §1; quest durations chosen so the D6 table holds
// (Smoothie 2 min / 19 slack, Ostra 6 / 1, Taco 3 / 14 for a fan in the food court at 21:20).
import type { Festival } from '@sidequest/contracts';

const t = (hhmm: string, day = '2027-07-10') => `${day}T${hhmm}:00+03:00`;

const zone = (id: string, name: string, capacity: number, baseRho: number) => ({ id, name, capacity, baseRho });
const city = { kind: 'city' as const, lat: 44.4455, lng: 26.0975, address: 'Piata Romana, Bucharest' };
const at = (zoneId: string) => ({ kind: 'zone' as const, zoneId });

const quest = (q: Partial<Festival['quests'][number]> & Pick<Festival['quests'][number], 'id' | 'title' | 'points'>) => ({
  phase: 'festival' as const,
  type: 'visit' as const,
  brandId: null,
  artistId: null,
  description: '',
  location: city,
  stationId: null,
  durationMin: 5,
  tags: [],
  window: { start: t('16:00'), end: t('02:00', '2027-07-12') },
  stock: null,
  minAge: 0,
  verification: 'rotating_qr' as const,
  verificationTarget: null,
  chainId: null,
  rewardId: null,
  ...q,
});

export const fixtureFestival: Festival = {
  id: 'aurora-2027',
  name: 'Aurora',
  timezone: 'Europe/Bucharest',
  days: ['2027-07-10', '2027-07-11'],
  demoOpensAt: t('21:20'),
  zones: [
    zone('A', 'Entrance', 3000, 0.3),
    zone('B', 'Food trucks', 1200, 0.35),
    zone('C', 'Main Stage', 6000, 0.3),
    zone('D', 'Pulse Zone', 1000, 0.25),
    zone('E', 'Food court', 1500, 0.3),
    zone('F', 'Forest Stage', 2000, 0.55),
    zone('G', 'Lake Stage', 1500, 0.35),
  ],
  stages: [
    { id: 'main', name: 'Main Stage', zoneId: 'C' },
    { id: 'forest', name: 'Forest Stage', zoneId: 'F' },
    { id: 'lake', name: 'Lake Stage', zoneId: 'G' },
  ],
  stations: [
    { id: 'st-pulse', name: 'Pulse Stand', zoneId: 'D', brandId: 'pulse' },
    { id: 'st-volta', name: 'Volta Tent', zoneId: 'C', brandId: 'volta' },
    { id: 'st-sonic', name: 'Sonic Booth', zoneId: 'F', brandId: 'sonic' },
    { id: 'st-taco', name: 'Taco Lab', zoneId: 'B', brandId: 'taco' },
    { id: 'st-forest', name: 'Forest Stage QR', zoneId: 'F', brandId: null },
  ],
  brands: [
    { id: 'pulse', name: 'Pulse Drinks', category: 'drinks', isAlcohol: false, targetCheckinsPerHour: 40 },
    { id: 'volta', name: 'Volta', category: 'telecom', isAlcohol: false, targetCheckinsPerHour: 30 },
    { id: 'sonic', name: 'Sonic', category: 'audio', isAlcohol: false, targetCheckinsPerHour: 20 },
    { id: 'taco', name: 'Taco Lab', category: 'food', isAlcohol: false, targetCheckinsPerHour: 30 },
  ],
  artists: [
    { id: 'nova-kairo', name: 'Nova Kairo', genres: ['hiphop'] },
    { id: 'ostra', name: 'Ostra', genres: ['house'] },
    { id: 'mirko-sol', name: 'Mirko Sol', genres: ['pop'] },
    { id: 'lumen', name: 'Lumen', genres: ['techno'] },
    { id: 'vela', name: 'Vela', genres: ['indie'] },
  ],
  concerts: [
    { id: 'c-mirko', artistId: 'mirko-sol', stageId: 'main', start: t('20:00'), end: t('21:15') },
    { id: 'c-ostra', artistId: 'ostra', stageId: 'forest', start: t('21:00'), end: t('22:40') },
    { id: 'c-nova', artistId: 'nova-kairo', stageId: 'main', start: t('22:00'), end: t('23:30') },
    { id: 'c-vela', artistId: 'vela', stageId: 'lake', start: t('21:30'), end: t('22:30') },
    { id: 'c-lumen-sat', artistId: 'lumen', stageId: 'forest', start: t('23:00'), end: t('00:00', '2027-07-11') },
    { id: 'c-lumen-sun', artistId: 'lumen', stageId: 'forest', start: t('23:00', '2027-07-11'), end: t('00:00', '2027-07-12') },
  ],
  quests: [
    quest({ id: 'q-schedule', phase: 'pre', type: 'digital', title: 'Choose 5 concerts', points: 30, window: null, verification: 'schedule', verificationTarget: 5, chainId: 'road' }),
    quest({ id: 'q-volta-store', phase: 'pre', title: 'Stop by the Volta store', points: 50, window: null, brandId: 'volta', chainId: 'road' }),
    quest({ id: 'q-listen-ostra', phase: 'pre', type: 'music_discover', title: 'Listen to a new artist: Ostra', points: 20, window: null, artistId: 'ostra', verification: 'self', chainId: 'road' }),
    quest({ id: 'q-smoothie', title: 'Smoothie at Pulse', points: 40, location: at('D'), stationId: 'st-pulse', brandId: 'pulse', durationMin: 6, tags: ['hiphop'], chainId: 'saturday', rewardId: 'r-smoothie' }),
    quest({ id: 'q-charge', title: 'Charge your phone at Volta', points: 30, location: at('C'), stationId: 'st-volta', brandId: 'volta', durationMin: 5, chainId: 'saturday' }),
    quest({ id: 'q-sonic', title: 'Try the Sonic headphones', points: 50, location: at('F'), stationId: 'st-sonic', brandId: 'sonic', durationMin: 20, chainId: 'saturday' }),
    quest({ id: 'q-taco', title: 'Taco at Taco Lab', points: 40, location: at('B'), stationId: 'st-taco', brandId: 'taco', durationMin: 9, tags: ['hiphop'], window: { start: t('17:00'), end: t('01:00', '2027-07-11') }, rewardId: 'r-taco' }),
    quest({ id: 'q-ostra-set', type: 'music_nowplaying', title: "Be at Ostra's set", points: 120, location: at('F'), stationId: 'st-forest', artistId: 'ostra', durationMin: 16, tags: ['hiphop'], window: { start: t('21:00'), end: t('22:40') }, chainId: 'saturday' }),
  ],
  rewards: [
    { id: 'r-fast-lane', name: 'Fast lane at the entrance', description: '', kind: 'claim', stock: 200, brandId: null },
    { id: 'r-tee', name: 'Aurora 2027 tee', description: '', kind: 'claim', stock: 150, brandId: null },
    { id: 'r-smoothie', name: 'Free smoothie', description: '', kind: 'claim', stock: 400, brandId: 'pulse' },
    { id: 'r-taco', name: 'Free taco', description: '', kind: 'claim', stock: 120, brandId: 'taco' },
  ],
  chains: [
    { id: 'road', name: 'Road to Aurora', phase: 'pre', rewardId: 'r-fast-lane' },
    { id: 'saturday', name: 'Saturday at Aurora', phase: 'festival', rewardId: 'r-tee' },
  ],
  walkMinutes: {
    A: { B: 4, C: 6, D: 7, E: 5, F: 10, G: 9 },
    B: { C: 4, D: 5, E: 3, F: 8, G: 7 },
    C: { D: 3, E: 4, F: 7, G: 8 },
    D: { E: 2, F: 6, G: 6 },
    E: { F: 6, G: 4 },
    F: { G: 5 },
  },
};
