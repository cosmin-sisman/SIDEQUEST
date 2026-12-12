import type { Quest } from '@sidequest/contracts';

// Demo scenarios §1.7. Durations and tags are not in the document: they are set so the planner at
// Saturday 21:20 shows the "Now" table of scenario D6 (see aurora.test.ts). Change them with that test.
const SAT_16 = '2027-07-10T16:00:00+03:00';
const MON_02 = '2027-07-12T02:00:00+03:00';

const AFTER = { start: '2027-07-12T00:00:00+03:00', end: '2027-08-31T00:00:00+03:00' };

/** A quest done in the app, without a place or a station. */
const step = (quest: Pick<Quest, 'id' | 'phase' | 'type' | 'title' | 'description' | 'points'> & Partial<Quest>): Quest => ({
  brandId: null,
  artistId: null,
  location: { kind: 'app' },
  stationId: null,
  durationMin: 0,
  tags: [],
  window: null,
  stock: null,
  minAge: 0,
  verification: 'app',
  verificationTarget: null,
  chainId: null,
  rewardId: null,
  ...quest,
});

/** The quest of the day before the festival: a minute or two, open that day only. */
const daily = (id: string, day: string, title: string, description: string): Quest =>
  step({ id, phase: 'pre', type: 'digital', title, description, points: 10, durationMin: 2, verification: 'self', window: { start: `${day}T00:00:00+03:00`, end: `${day}T23:59:59+03:00` } });

/** A place in Bucharest: the map app opens on its address, the fan says they went. */
const cityWalk = (quest: Pick<Quest, 'id' | 'phase' | 'title' | 'description' | 'points'> & { lat: number; lng: number; address: string } & Partial<Quest>): Quest => {
  const { lat, lng, address, ...rest } = quest;
  return step({ type: 'visit', durationMin: 30, verification: 'self', action: 'map', location: { kind: 'city', lat, lng, address }, ...rest });
};

/** A photo the recogniser on the phone looks at: it knows the kind of object, never the brand. Not sure = a person decides. */
const photo = (quest: Pick<Quest, 'id' | 'phase' | 'title' | 'description' | 'points'> & { photoOf: string[] } & Partial<Quest>): Quest =>
  step({ type: 'photo', verification: 'photo_ai', ugc: { kind: 'photo', minSec: null, maxSec: null }, ...quest });

/**
 * A crowd quest: hidden until another zone is full, then it gives people a reason to walk to this
 * one. Short and well paid on purpose, so it beats the queue.
 */
const relief = (id: string, zoneId: string, title: string, description: string, points: number, tags: Quest['tags'] = []): Quest =>
  step({ id, phase: 'festival', type: 'visit', title, description, points, tags, durationMin: 3, location: { kind: 'zone', zoneId }, verification: 'self', whenCrowded: true });

export const quests: Quest[] = [
  // Before the festival: chain "Road to Aurora"
  {
    id: 'q-five-sets',
    phase: 'pre',
    type: 'digital',
    brandId: null,
    artistId: null,
    title: 'Choose your 5 concerts',
    description: 'Add five concerts to your schedule. It ticks itself off at the fifth.',
    location: { kind: 'app' },
    stationId: null,
    points: 30,
    durationMin: 0,
    tags: [],
    window: null,
    stock: null,
    minAge: 0,
    verification: 'schedule',
    verificationTarget: 5,
    chainId: 'drum',
    rewardId: null,
  },
  {
    id: 'q-volta-store',
    phase: 'pre',
    type: 'visit',
    brandId: 'volta',
    artistId: null,
    title: 'Visit the Volta store',
    description: 'Scan the QR on the tablet at the Volta store in Piața Romană.', // english-check: allow — a proper name keeps its Romanian spelling
    location: { kind: 'city', lat: 44.4459, lng: 26.0976, address: 'Piața Romană, Bucharest' }, // english-check: allow — a proper name keeps its Romanian spelling
    stationId: 'st-volta-store',
    points: 50,
    durationMin: 10,
    tags: [],
    window: null,
    stock: null,
    minAge: 0,
    verification: 'rotating_qr',
    verificationTarget: null,
    chainId: 'drum',
    rewardId: null,
  },
  {
    id: 'q-ostra-listen',
    phase: 'pre',
    type: 'music_discover',
    brandId: null,
    artistId: 'ostra',
    title: 'Listen to a new artist: Ostra',
    description: 'Play a preview of Ostra, then tap "Done".',
    location: { kind: 'app' },
    stationId: null,
    points: 20,
    durationMin: 3,
    tags: ['indie', 'hiphop'],
    window: null,
    stock: null,
    minAge: 0,
    verification: 'self',
    verificationTarget: null,
    chainId: 'drum',
    rewardId: null,
  },
  // At the festival: chain "Saturday at Aurora", plus Taco Lab on its own
  {
    id: 'q-pulse',
    phase: 'festival',
    type: 'visit',
    brandId: 'pulse',
    artistId: null,
    title: 'Smoothie at Pulse',
    description: 'Grab a smoothie at the Pulse stand and scan the QR on the tablet.',
    location: { kind: 'zone', zoneId: 'D' },
    stationId: 'st-pulse',
    points: 40,
    // 6, not the 5 of the document's quests.csv example: the D6 table (19 min slack) is what the demo reads aloud.
    durationMin: 6,
    tags: ['hiphop', 'house'],
    window: { start: SAT_16, end: MON_02 },
    stock: 400,
    minAge: 0,
    verification: 'rotating_qr',
    verificationTarget: null,
    chainId: 'sambata',
    rewardId: 'r-smoothie',
  },
  {
    id: 'q-volta-charge',
    phase: 'festival',
    type: 'visit',
    brandId: 'volta',
    artistId: null,
    title: 'Charge your phone at Volta',
    description: 'Plug in at the Volta tent and scan the QR on the tablet.',
    location: { kind: 'zone', zoneId: 'C' },
    stationId: 'st-volta',
    points: 30,
    durationMin: 5,
    tags: [],
    window: { start: SAT_16, end: MON_02 },
    stock: null,
    minAge: 0,
    verification: 'rotating_qr',
    verificationTarget: null,
    chainId: 'sambata',
    rewardId: null,
  },
  {
    id: 'q-sonic',
    phase: 'festival',
    type: 'visit',
    brandId: 'sonic',
    artistId: null,
    title: 'Test the Sonic headphones',
    description: 'Try a set on Sonic headphones at the Sonic booth and scan the QR.',
    location: { kind: 'zone', zoneId: 'F' },
    stationId: 'st-sonic',
    points: 50,
    durationMin: 5,
    tags: ['electronic', 'house'],
    window: { start: SAT_16, end: MON_02 },
    stock: null,
    minAge: 0,
    verification: 'rotating_qr',
    verificationTarget: null,
    chainId: 'sambata',
    rewardId: null,
  },
  {
    id: 'q-taco',
    phase: 'festival',
    type: 'visit',
    brandId: 'taco-lab',
    artistId: null,
    title: 'Taco at Taco Lab',
    description: 'Order a taco at Taco Lab and scan the QR on the tablet.',
    location: { kind: 'zone', zoneId: 'B' },
    stationId: 'st-taco',
    points: 40,
    durationMin: 9,
    tags: ['hiphop'],
    window: { start: '2027-07-10T17:00:00+03:00', end: '2027-07-12T01:00:00+03:00' },
    stock: 120,
    minAge: 0,
    verification: 'rotating_qr',
    verificationTarget: null,
    chainId: null,
    rewardId: 'r-taco',
  },
  {
    id: 'q-ostra-set',
    phase: 'festival',
    type: 'visit',
    brandId: null,
    artistId: 'ostra',
    title: "Be at Ostra's set",
    description: 'Scan the QR at the Forest Stage during the Ostra set.',
    location: { kind: 'zone', zoneId: 'F' },
    stationId: 'st-padure',
    points: 120,
    durationMin: 16,
    tags: ['hiphop', 'indie'],
    window: { start: '2027-07-10T21:00:00+03:00', end: '2027-07-10T22:40:00+03:00' },
    stock: null,
    minAge: 0,
    verification: 'rotating_qr',
    verificationTarget: null,
    chainId: 'sambata',
    rewardId: null,
  },
  // UGC missions (F18, §9.4): a photo or a short clip, moderated; points on approval.
  {
    id: 'q-ugc-fit',
    phase: 'pre',
    type: 'ugc',
    brandId: null,
    artistId: null,
    title: 'Your festival fit',
    description: 'A photo of the outfit you are wearing to Aurora. Just you, no other faces up close.',
    location: { kind: 'app' },
    stationId: null,
    points: 40,
    durationMin: 0,
    tags: [],
    window: null,
    stock: null,
    minAge: 0,
    verification: 'ugc_review',
    verificationTarget: null,
    chainId: null,
    rewardId: null,
    ugc: { kind: 'photo', minSec: null, maxSec: null },
  },
  {
    id: 'q-ugc-ostra',
    phase: 'festival',
    type: 'ugc',
    brandId: null,
    artistId: 'ostra',
    title: 'Your moment at Ostra',
    description: 'A 5 to 15 second clip of the Ostra set. Scan the Forest Stage QR first: the clip counts within 30 minutes of it.',
    location: { kind: 'app' },
    stationId: 'st-padure',
    points: 80,
    durationMin: 0,
    tags: ['hiphop', 'indie'],
    window: { start: '2027-07-10T21:00:00+03:00', end: '2027-07-10T23:10:00+03:00' },
    stock: null,
    minAge: 0,
    verification: 'ugc_review',
    verificationTarget: null,
    chainId: null,
    rewardId: null,
    ugc: { kind: 'clip', minSec: 5, maxSec: 15 },
  },
  {
    id: 'q-ugc-volta',
    phase: 'festival',
    type: 'ugc',
    brandId: 'volta',
    artistId: null,
    title: 'Show us the Volta stand',
    description: 'A photo at the Volta stand. Check in at its QR first: the photo counts within 30 minutes of it.',
    location: { kind: 'app' },
    stationId: 'st-volta',
    points: 50,
    durationMin: 0,
    tags: [],
    window: { start: '2027-07-10T17:00:00+03:00', end: '2027-07-12T01:00:00+03:00' },
    stock: null,
    minAge: 0,
    verification: 'ugc_review',
    verificationTarget: null,
    chainId: null,
    rewardId: null,
    ugc: { kind: 'photo', minSec: null, maxSec: null },
  },
  // The journey's steps. `app` completes by itself when the fan does the step (domain: journey.ts).
  step({ id: 'q-blind', phase: 'pre', type: 'music_discover', title: 'Three songs, no names', description: 'Listen first, see the name after. You choose with your ears only.', points: 40, durationMin: 2 }),
  step({ id: 'q-crew', phase: 'pre', type: 'crew', title: 'Bring your people', description: 'Start a crew and share its code. It counts when the second person joins.', points: 50 }),
  daily('q-day-tue', '2027-07-06', 'Send a song to someone you miss', 'Not a link dump: one song, one line about why you thought of them.'),
  daily('q-day-wed', '2027-07-07', 'Ask someone for their first concert', 'A colleague, a parent, the person in the lift. First concert, what they remember.'),
  daily('q-day-thu', '2027-07-08', 'Walk home with a genre you never play', 'One album, one street you do not usually take.'),
  daily('q-day-fri', '2027-07-09', 'Pack one thing for somebody else', 'Earplugs, a poncho, a snack. You will meet who needs it.'),
  step({ id: 'q-mate', phase: 'festival', type: 'crew', title: 'Meet someone new', description: 'We match you with a fan who likes what you like. Find each other, trade codes, start talking.', points: 100, durationMin: 10 }),
  step({ id: 'q-moment', phase: 'festival', type: 'crew', title: 'Light up the night', description: 'When the festival calls, every phone lights up at the same second. Be one of them.', points: 30 }),
  step({ id: 'q-after-mood', phase: 'after', type: 'digital', title: 'Say how it felt', description: 'Up to three words. Together they become the festival in its own words.', points: 20, chainId: 'after', window: AFTER }),
  step({ id: 'q-after-listen', phase: 'after', type: 'music_discover', title: 'Listen again', description: 'Play the artist you found this weekend, now that you know the name.', points: 20, chainId: 'after', window: AFTER, verification: 'self' }),
  step({ id: 'q-after-next', phase: 'after', type: 'digital', title: 'Choose your next chapter', description: 'Your people, your points and your taste come with you.', points: 30, chainId: 'after', window: AFTER }),

  // ─── Quests that use the rest of the phone: calendar, wallet, music, maps, a ride home, the wristband ───
  step({ id: 'q-calendar', phase: 'pre', type: 'digital', title: 'Put your concerts in your calendar', description: 'Your schedule becomes calendar events, with the stage and a reminder 20 minutes before each one.', points: 30, durationMin: 1, verification: 'self', action: 'calendar', chainId: 'ready' }),
  step({ id: 'q-wallet', phase: 'pre', type: 'digital', title: 'Your pass, in your phone wallet', description: 'Ticket, points and prizes on one card that opens without signal.', points: 30, durationMin: 1, verification: 'self', action: 'wallet', chainId: 'ready' }),
  step({ id: 'q-music', phase: 'pre', type: 'music_discover', title: 'Connect your music', description: 'We match what you already play with the line-up, and find who you would love and have not followed yet.', points: 40, durationMin: 1, verification: 'self', action: 'music', chainId: 'ready' }),
  step({ id: 'q-cashless', phase: 'festival', type: 'visit', title: 'Skip the cash, pay with your wristband', description: 'Pay for anything in the Food court with the wristband. The till confirms it, you do nothing else.', points: 40, durationMin: 8, verification: 'self', action: 'cashless' }),
  step({ id: 'q-ride', phase: 'festival', type: 'visit', title: 'Share the ride home', description: 'Find people going your way, split one car, or take the festival shuttle and scan the QR next to its door.', points: 60, durationMin: 15, stationId: 'st-shuttle', verification: 'rotating_qr', action: 'ride' }),
  step({ id: 'q-share', phase: 'festival', type: 'ugc', title: 'Post your Aurora', description: 'One post, your words, #AuroraQuest. We only hand you the line and the link.', points: 40, durationMin: 2, verification: 'self', action: 'share' }),

  // Photo quests, checked on the phone.
  photo({ id: 'q-photo-smoothie', phase: 'festival', brandId: 'pulse', stationId: 'st-pulse', title: 'Show us your smoothie', description: 'A photo of the cup in your hand. The AI on your phone looks for a cup and gives the points on the spot.', points: 60, window: { start: SAT_16, end: MON_02 }, photoOf: ['cup', 'wine glass', 'bottle', 'bowl'] }),
  photo({ id: 'q-photo-refill', phase: 'festival', title: 'Refill, do not rebuy', description: 'A photo of your bottle or cup at a water point. Same bottle all night, less plastic on the grass.', points: 40, photoOf: ['bottle', 'cup'] }),
  photo({ id: 'q-photo-bag', phase: 'pre', title: 'Packed and ready', description: 'A photo of the bag you are taking to Aurora.', points: 30, photoOf: ['backpack', 'handbag', 'suitcase'] }),

  // In the city, with the map app.
  cityWalk({ id: 'q-city-murals', phase: 'pre', title: 'Find the painted walls', description: 'Walk Arthur Verona street and look up. Pick the wall you would put on a record sleeve.', points: 50, lat: 44.4433, lng: 26.1003, address: 'Strada Arthur Verona, Bucharest' }),
  cityWalk({ id: 'q-city-coffee', phase: 'pre', title: 'Coffee in a street you never walked', description: 'Get off one stop early, walk into the first place you do not know, stay for one album side.', points: 40, lat: 44.4396, lng: 26.0963, address: 'Calea Victoriei, Bucharest' }),
  cityWalk({ id: 'q-city-dish', phase: 'pre', title: 'One local dish, recommended by a local', description: 'Ask someone at the market what they eat there. Order that.', points: 40, lat: 44.4467, lng: 26.1250, address: 'Piața Obor, Bucharest' }), // english-check: allow — a proper name keeps its Romanian spelling
  cityWalk({ id: 'q-after-view', phase: 'after', title: 'The quiet side of the city', description: 'Take the person you met to the lake in Herăstrău. No stage this time.', points: 40, window: AFTER, lat: 44.4707, lng: 26.0826, address: 'Parcul Herăstrău, Bucharest' }), // english-check: allow — a proper name keeps its Romanian spelling
  step({ id: 'q-after-share', phase: 'after', type: 'ugc', title: 'Post your weekend', description: 'Your recap, your words. Send it to the group that could not come.', points: 30, window: AFTER, verification: 'self', action: 'share' }),

  // At the festival, good for everyone. No zone: Now's top 3 plans by zone and time, these fit any gap.
  step({ id: 'q-small-stage', phase: 'festival', type: 'music_discover', title: 'A stage you have not been to yet', description: 'Stand in front of the Lake Stage for two songs. Somebody there is playing the night of their life.', points: 50, durationMin: 8, verification: 'self', tags: ['ambient', 'indie'] }),
  step({ id: 'q-cups', phase: 'festival', type: 'visit', title: 'Bring back three cups', description: 'Yours and two from the grass. The bar takes them all.', points: 30, durationMin: 10, verification: 'self' }),

  // Crowd quests: they open by themselves when another zone is full.
  relief('q-relief-lake', 'G', 'Five minutes by the water', 'It is quieter at the Lake Stage, and you still hear the bass. Sit down, breathe, come back.', 60, ['ambient', 'indie']),
  relief('q-relief-court', 'E', 'Dinner while they queue', 'The Food court has free tables right now. Eat first, dance after.', 60),
  relief('q-relief-pulse', 'D', 'Dance where there is room', 'Same sound, more space: the Pulse Zone terrace sees the Main Stage screens.', 50, ['house', 'electronic']),
  relief('q-relief-forest', 'F', 'Take the long way, through the trees', 'The path to the Forest Stage is lit and almost empty.', 60, ['indie']),
  relief('q-relief-trucks', 'B', 'First in line for once', 'The food trucks have no queue at this minute.', 50),
  relief('q-relief-gate', 'A', 'Breathe at the gate', 'Cool air, seats and free water at the Entrance. Back in five.', 40),
];
