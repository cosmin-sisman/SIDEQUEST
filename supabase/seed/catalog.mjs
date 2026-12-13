// Catalog for the Aurora demo: the content the design shows, as data. Used by scripts/seed.mjs.
// Fictional names only. English copy, no emoji, no exclamation marks.

export const PALETTE = ["#d4ff3a", "#ff5b3a", "#8c6bff", "#4cd3ff", "#ffc83a"];

// supabase/seed/img/* (see design-ref/assets-usage.txt for the alt text of each)
export const IMG = {
  cafe: "e9575a3c5d443b1db0065f1e03603cd6.jpg",
  mural: "d46991bacc99889529115c308c554aa2.jpg",
  smallStage: "6bb9691d570bf979febfff993d731286.jpg",
  friendsLight: "b64e5fd53015bf683f4a55f0914b254b.jpg",
  lemonade: "956a62b6bd3f14b4d1e88fe73083564d.jpg",
  lake: "efc9028b23b228ad7b7f5589abdc6095.jpg",
  crowd: "5c18b59d7037565d226a890512a7f3ce.jpg",
  guitar: "e01756abdc9db142b2eb2148fd27e6a7.jpg",
  gate: "12661d3ba2c5607d8aea93b57a2a384c.jpg",
  tunnel: "235719d3ae24b5b504b9c522c182c54a.jpg",
  runners: "0a249733c62124dc2cb38eea6ecbf6ef.jpg",
  winter: "3b1a27174a2569dfe126f11d11e296b3.jpg",
  blossom: "35a5529041035d0d7150d3ef3da71a12.jpg",
  tram: "9366d4934098a04cfc546417eabe9dd5.jpg",
  fireworks: "e41a2f1003915d09d5e4fbff5794078d.jpg",
  backstage: "8894da374aa0da72cec886a908c3efe9.jpg",
  tee: "738bb30b300657fb58335e4b67117671.jpg",
  can: "2fbc80903338b6710bf74943e92a5fc0.jpg",
  tote: "390a11df8269f13f352fd0c001be112d.jpg",
  dj: "2a010a6c5f7820f47739543b8b26c31a.jpg",
  singer: "42e6d6e87e7a855e5f9107a6c72809e3.jpg",
  food: "b82bf6932c9405188e46d604117de882.jpg",
  nfc: "20c369b2170b2c258c77feb381a85663.jpg",
  leaves: "60d974092cb3679d553581637a90e5b4.jpg",
  headphones: "3f207a4573c13206b694f21cd8385e95.jpg",
};

// One site on a lake shore; map_x / map_y are positions on the drawn map (0-100).
export const places = [
  { id: "main-gate", name: "Main Gate", kind: "gate", brand: null, lat: 44.47672, lng: 26.07805, radius_m: 80, map_x: 12, map_y: 82, density: "busy", img: IMG.gate },
  { id: "main-stage", name: "Main Stage", kind: "stage", brand: null, lat: 44.47935, lng: 26.08012, radius_m: 120, map_x: 52, map_y: 24, density: "full", img: IMG.fireworks },
  { id: "small-stage", name: "Small Stage", kind: "stage", brand: null, lat: 44.47841, lng: 26.07768, radius_m: 70, map_x: 24, map_y: 44, density: "free", img: IMG.smallStage },
  { id: "forest-stage", name: "Forest Stage", kind: "stage", brand: null, lat: 44.48022, lng: 26.07731, radius_m: 80, map_x: 18, map_y: 16, density: "busy", img: IMG.dj },
  { id: "lake-stage", name: "Lake Stage", kind: "stage", brand: null, lat: 44.47902, lng: 26.08263, radius_m: 90, map_x: 84, map_y: 30, density: "busy", img: IMG.lake },
  { id: "acoustic-tent", name: "Acoustic Tent", kind: "stage", brand: null, lat: 44.47786, lng: 26.08141, radius_m: 50, map_x: 68, map_y: 58, density: "free", img: IMG.guitar },
  { id: "sunrise-deck", name: "Sunrise Deck", kind: "stage", brand: null, lat: 44.47991, lng: 26.08352, radius_m: 50, map_x: 92, map_y: 12, density: "free", img: IMG.crowd },
  { id: "brisa-stand", name: "Brisa stand", kind: "stand", brand: "Brisa", lat: 44.47823, lng: 26.07962, radius_m: 40, map_x: 44, map_y: 50, density: "busy", img: IMG.lemonade },
  { id: "nord-stand", name: "Nord stand", kind: "stand", brand: "Nord", lat: 44.47751, lng: 26.07894, radius_m: 40, map_x: 32, map_y: 68, density: "free", img: IMG.tee },
  { id: "lumen", name: "Lumen", kind: "art", brand: "Lumen", lat: 44.47968, lng: 26.08121, radius_m: 60, map_x: 66, map_y: 18, density: "busy", img: IMG.tunnel },
  { id: "mar-cafe", name: "Mar Cafe", kind: "food", brand: "Mar Cafe", lat: 44.47712, lng: 26.08016, radius_m: 40, map_x: 50, map_y: 78, density: "free", img: IMG.cafe },
  { id: "food-court", name: "Food Court", kind: "food", brand: null, lat: 44.47769, lng: 26.08224, radius_m: 70, map_x: 80, map_y: 66, density: "full", img: IMG.food },
  { id: "lakeside-chill", name: "Lakeside Chill", kind: "chill", brand: null, lat: 44.47861, lng: 26.08318, radius_m: 80, map_x: 90, map_y: 46, density: "free", img: IMG.headphones },
  { id: "blue-heron", name: "The Blue Heron mural", kind: "art", brand: null, lat: 44.47688, lng: 26.07702, radius_m: 50, map_x: 8, map_y: 62, density: "free", img: IMG.mural },
  { id: "mural-balcony", name: "Grandma's Balcony mural", kind: "art", brand: null, lat: 44.47735, lng: 26.07688, radius_m: 50, map_x: 6, map_y: 44, density: "free", img: IMG.mural },
  { id: "mural-tram-21", name: "Tram 21 mural", kind: "art", brand: null, lat: 44.47655, lng: 26.07935, radius_m: 50, map_x: 36, map_y: 92, density: "free", img: IMG.mural },
  { id: "mural-paper-boats", name: "Paper Boats mural", kind: "art", brand: null, lat: 44.47815, lng: 26.08395, radius_m: 50, map_x: 96, map_y: 58, density: "free", img: IMG.mural },
  { id: "mural-sleeping-fox", name: "The Sleeping Fox mural", kind: "art", brand: null, lat: 44.48045, lng: 26.07905, radius_m: 50, map_x: 36, map_y: 8, density: "free", img: IMG.mural },
  { id: "mural-sunflower", name: "Sunflower Wall", kind: "art", brand: null, lat: 44.47668, lng: 26.08175, radius_m: 50, map_x: 66, map_y: 88, density: "free", img: IMG.mural },
  { id: "mural-two-swimmers", name: "Two Swimmers mural", kind: "art", brand: null, lat: 44.47948, lng: 26.08215, radius_m: 50, map_x: 76, map_y: 42, density: "free", img: IMG.mural },
  { id: "mural-night-garden", name: "Night Garden mural", kind: "art", brand: null, lat: 44.47895, lng: 26.07712, radius_m: 50, map_x: 8, map_y: 30, density: "free", img: IMG.mural },
  { id: "prize-desk", name: "Prize desk", kind: "stand", brand: null, lat: 44.47701, lng: 26.07853, radius_m: 40, map_x: 22, map_y: 86, density: "free", img: IMG.gate },
];

export const rewards = [
  // prizes: limited stock, held for the fan, collected at a stand
  { id: "brisa-can", name: "Brisa can", description: "The prize can for cracking the recipe, with this summer's wave pattern. One per fan, while stock lasts.", kind: "prize", brand: "Brisa", img: IMG.can, cost_points: null, stock: 212, stock_total: 300, hold_minutes: 60, fallback_points: 150, pickup_place_id: "brisa-stand", data: { from: "Brisa's secret recipe" } },
  { id: "backstage-tour", name: "A backstage tour", description: "Twenty minutes behind the Main Stage with the Lumen crew, for the first 20 fans who finish.", kind: "prize", brand: "Lumen", img: IMG.backstage, cost_points: null, stock: 14, stock_total: 20, hold_minutes: 240, fallback_points: 150, pickup_place_id: "lumen", data: { from: "The light behind the stage" } },
  { id: "front-of-stage", name: "Front-of-stage access", description: "A wristband for the front pit at the Main Stage, one set of your choice.", kind: "prize", brand: null, img: IMG.fireworks, cost_points: null, stock: 188, stock_total: 500, hold_minutes: 180, fallback_points: 200, pickup_place_id: "prize-desk", data: { from: "Road to Aurora" } },
  { id: "nord-15", name: "15% off at Nord", description: "One voucher, valid 14 days in any Nord shop or online.", kind: "prize", brand: "Nord", img: IMG.tee, cost_points: null, stock: 640, stock_total: 1000, hold_minutes: 240, fallback_points: 80, pickup_place_id: "nord-stand", data: { from: "10 km with Nord" } },
  { id: "free-espresso", name: "A free espresso", description: "Every fifth receipt code is an espresso on the house at Mar Cafe.", kind: "prize", brand: "Mar Cafe", img: IMG.cafe, cost_points: null, stock: 412, stock_total: 600, hold_minutes: 240, fallback_points: 20, pickup_place_id: "mar-cafe", data: { from: "The code on the receipt" } },
  { id: "nord-tee-prize", name: "A Nord t-shirt", description: "The plain black one. Yours when all eight murals are in.", kind: "prize", brand: "Nord", img: IMG.tee, cost_points: null, stock: 36, stock_total: 40, hold_minutes: 240, fallback_points: 200, pickup_place_id: "nord-stand", data: { from: "City murals" } },
  // shop: bought with points
  { id: "nord-tote", name: "Nord tote bag", description: "Plain canvas, long handles, fits a jacket and a water bottle.", kind: "shop", brand: "Nord", img: IMG.tote, cost_points: 400, stock: 38, stock_total: 120, hold_minutes: 120, fallback_points: 400, pickup_place_id: "nord-stand", data: { category: "Merch" } },
  { id: "nord-tee", name: "Nord t-shirt", description: "Plain black, heavy cotton. Pick your size at the Nord stand.", kind: "shop", brand: "Nord", img: IMG.tee, cost_points: 900, stock: 12, stock_total: 60, hold_minutes: 120, fallback_points: 900, pickup_place_id: "nord-stand", data: { category: "Merch" } },
  { id: "brisa-can-shop", name: "Brisa collectible can", description: "The collectible can, without the chain. Collect it cold at the Brisa stand.", kind: "shop", brand: "Brisa", img: IMG.can, cost_points: 250, stock: 212, stock_total: 300, hold_minutes: 60, fallback_points: 250, pickup_place_id: "brisa-stand", data: { category: "Drinks" } },
  { id: "streak-freeze", name: "Streak freeze", description: "Covers one missed day. It is used on its own when you need it.", kind: "shop", brand: null, img: IMG.winter, cost_points: 150, stock: null, stock_total: null, hold_minutes: null, fallback_points: null, pickup_place_id: null, data: { category: "Boosts", note: "Covers one missed day", effect: "streak_freeze" } },
  { id: "skip-the-queue", name: "Skip the food queue", description: "Once, at any stall in the Food Court. Show the ticket at the side window.", kind: "shop", brand: null, img: IMG.food, cost_points: 300, stock: 64, stock_total: 100, hold_minutes: 120, fallback_points: 300, pickup_place_id: "food-court", data: { category: "At Aurora", note: "Once, any stall" } },
  { id: "front-of-stage-set", name: "Front-of-stage, one set", description: "The front pit for one set tonight. Twenty a night, Gold level and up.", kind: "shop", brand: null, img: IMG.fireworks, cost_points: 1500, stock: 3, stock_total: 20, hold_minutes: 180, fallback_points: 1500, pickup_place_id: "prize-desk", data: { category: "At Aurora", note: "20 a night", level: "Gold", min_level: "Gold" } },
  // perks: season tier rewards
  { id: "next-year-20", name: "20% off next year's ticket", description: "Season tier 5. The code lands in your wallet when Aurora closes.", kind: "perk", brand: null, img: IMG.lake, cost_points: null, stock: null, stock_total: null, hold_minutes: null, fallback_points: null, pickup_place_id: null, data: { category: "Perks", tier: 5 } },
  { id: "double-season-xp", name: "Double season XP on live moments", description: "Match the song at a stage and that quest pays double season XP.", kind: "perk", brand: null, img: IMG.crowd, cost_points: null, stock: null, stock_total: null, hold_minutes: null, fallback_points: null, pickup_place_id: null, data: { category: "Perks", season: "Aurora Summer" } },
];

const quiz = (seconds, questions) => ({ seconds, pass: 2, questions });

export const quests = [
  // ---------- daily ----------
  {
    id: "something-new-on-your-way", title: "Something new on your way", form: "daily", featured: true, img: IMG.mural, xp: 50, points: 30,
    summary: "Picked for you, 8 min walk",
    story: "You have never walked down to the lake wall. There is a mural at the end of the path.",
    data: { proof_label: "Photo check", distance: "8 min from your route", picked: true },
    steps: [
      { title: "Pick your detour", summary: "Three places you have not been to yet. Choose one.", proof_type: "adaptive_ai", xp: 10, config: { options: [
        { id: "blue-heron", title: "The Blue Heron mural", summary: "8 min walk, by the lake wall" },
        { id: "acoustic-tent", title: "The Acoustic Tent", summary: "5 min walk, quiet sets all evening" },
        { id: "lakeside-chill", title: "Lakeside Chill", summary: "11 min walk, hammocks and a view" },
      ] } },
      { title: "Walk to the mural", summary: "We check that you are within 50 m of the wall.", proof_type: "gps_geofence", place_id: "blue-heron", xp: 15 },
      { title: "Take a photo of the heron", summary: "The whole bird in the frame, you can be in it too.", proof_type: "photo_ai", place_id: "blue-heron", xp: 25, config: { prompt: "A colourful mural of a blue heron on a wall", pass: 0.8, review: 0.6 } },
    ],
  },
  {
    id: "code-on-the-receipt", title: "The code on the receipt", form: "daily", brand: "Mar Cafe", img: IMG.cafe, xp: 30, points: 20,
    summary: "Mar Cafe, 5th receipt is a free espresso",
    story: "Buy anything at Mar Cafe, find the six characters at the bottom of the receipt and type them in.",
    data: { place: "Mar Cafe", open_until: "20:00", every: 5, prize: "A free espresso", note: "One receipt a day. Each code works once." },
    anti_cheat: { one_per_period: true, code_single_use: true },
    steps: [
      { title: "Buy anything at Mar Cafe", summary: "Any drink or pastry counts.", proof_type: "partner_payment", place_id: "mar-cafe", xp: 10, config: { partner: "Mar Cafe" } },
      { title: "Type in the receipt code", summary: "It is printed at the bottom of the receipt.", proof_type: "hidden_code", place_id: "mar-cafe", xp: 20, config: { code: "MAR-5X2K" } },
    ],
  },
  {
    id: "three-questions-on-the-tram", title: "Three questions on the tram", form: "daily", img: IMG.tram, xp: 20, points: 10,
    summary: "Takes one minute",
    story: "Three questions about Aurora, 15 seconds each. Two right answers are enough.",
    data: { duration: "3 questions, 15 seconds each" },
    steps: [
      { title: "Answer three questions", summary: "45 seconds in total. Two right answers pass.", proof_type: "timed_quiz", xp: 20, config: quiz(45, [
        { q: "How many stages does Aurora have this year?", options: ["Four", "Five", "Six", "Eight"], answer: 2 },
        { q: "Which installation goes dark for a minute every night?", options: ["Lumen", "The Lake Stage", "The Main Gate", "The Food Court"], answer: 0 },
        { q: "Who plays the Small Stage tonight?", options: ["Mono Fjord", "Luna Vale", "Soft Thunder", "Kilo Marin"], answer: 1 },
      ]) },
    ],
  },
  {
    id: "first-through-the-gate", title: "First through the gate", form: "daily", img: IMG.gate, xp: 25, points: 10,
    summary: "Scan the code on the gate arch",
    story: "Every day starts at the Main Gate. Scan the code under the string lights on your way in.",
    steps: [
      { title: "Scan the QR on the gate arch", summary: "It is on the left pillar, at eye level.", proof_type: "qr_scan", place_id: "main-gate", xp: 25, config: { code: "AURORA-GATE" } },
    ],
  },
  {
    id: "brisa-sunset-sip", title: "Brisa Sunset Sip", form: "daily", brand: "Brisa", img: IMG.lemonade, xp: 40, points: 25,
    summary: "A cold one at the Brisa stand before sunset",
    story: "Order anything at the Brisa stand and ask the crew for their stand code.",
    steps: [
      { title: "Get the crew to check you in", summary: "The crew at the Brisa stand show a code. Type it or scan it.", proof_type: "crew_scan", place_id: "brisa-stand", xp: 40, config: { code: "BRISA-SIP" } },
    ],
  },
  {
    id: "catch-luna-vale", title: "Catch Luna Vale at the Small Stage", form: "daily", img: IMG.guitar, xp: 80, points: 40,
    summary: "Space in the crowd, 4 min away",
    story: "Luna Vale is on now. Hold your phone up during Paper Lanterns and let it listen.",
    data: { multiplier: "2x XP", walk: "4 min", crowd: "Space in the crowd" },
    steps: [
      { title: "Match the song at the stage", summary: "Ten seconds of listening is enough.", proof_type: "audio_match", place_id: "small-stage", xp: 80, config: { track: "Paper Lanterns", artist: "Luna Vale" } },
    ],
  },
  // ---------- weekly ----------
  {
    id: "ten-km-with-nord", title: "10 km with Nord", form: "weekly", brand: "Nord", img: IMG.runners, xp: 120, points: 80, reward_id: "nord-15",
    summary: "Run or walk 10 km before Sunday night",
    story: "Run or walk 10 km before Sunday night. Any route counts. Distance comes from your activity tracker; manual entries and vehicle speeds are ignored.",
    data: { goal: 10, unit: "km", done: 6.4, alt: "No tracker? Walk the Lakeside loop and check in at the three posts instead." },
    anti_cheat: { max_speed_kmh: 25, manual_entries: false },
    steps: [
      { title: "Move with your tracker on", summary: "Run or walk. We count the steps from your phone.", proof_type: "movement", xp: 120, config: { steps: 500 } },
    ],
  },
  {
    id: "aurora-playlist", title: "Aurora playlist of the week", form: "weekly", img: IMG.headphones, xp: 100, points: 60,
    summary: "Listen for a while, then catch one song live",
    story: "This week's playlist is the Aurora line-up. Listen on the way in, then match one of the songs at a stage.",
    data: { goal: 60, unit: "min", done: 38 },
    steps: [
      { title: "Listen to the playlist", summary: "Thirty seconds without skipping counts as a listen.", proof_type: "listening", xp: 40, config: { seconds: 30, track: "Coral Light", artist: "Ilinca Rae" } },
      { title: "Match a playlist song live", summary: "Hold the phone up when you hear it at a stage.", proof_type: "audio_match", place_id: "main-stage", xp: 60, config: { track: "Coral Light", artist: "Ilinca Rae" } },
    ],
  },
  {
    id: "bring-a-friend-for-coffee", title: "Bring a friend for coffee", form: "weekly", brand: "Mar Cafe", img: IMG.cafe, xp: 150, points: 100,
    summary: "For you and for them",
    story: "Challenge a friend to meet you at Mar Cafe, then swap codes at the counter. You both get the XP.",
    data: { for_both: true },
    steps: [
      { title: "Challenge a friend", summary: "Pick someone from your friends list.", proof_type: "friend_challenge", xp: 50, config: { goal: "Meet at Mar Cafe before Sunday" } },
      { title: "Meet and swap codes", summary: "Type the invite code your friend shows you.", proof_type: "meet_someone", place_id: "mar-cafe", xp: 100 },
    ],
  },
  // ---------- chain ----------
  {
    id: "road-to-aurora", title: "Road to Aurora", form: "chain", img: IMG.lake, xp: 250, points: 150, reward_id: "front-of-stage",
    summary: "Four steps, in order. Prize: front-of-stage access",
    story: "From the invite to the front row. Four steps, in order, before the last night.",
    on_fail: { retry: true, fallback_points: 200 },
    steps: [
      { title: "Bring a friend along", summary: "Challenge a friend to come to Aurora with you.", proof_type: "friend_challenge", xp: 40, config: { goal: "Come to Aurora with me" } },
      { title: "Walk through the Main Gate", summary: "We check that you are at the gate.", proof_type: "gps_geofence", place_id: "main-gate", xp: 50 },
      { title: "Link your ticket", summary: "Scan the code on your Aurora ticket.", proof_type: "ticket_scan", place_id: "main-gate", xp: 60, config: { partner: "Aurora tickets" } },
      { title: "Tap in at the Main Stage", summary: "Hold your phone against the glowing post by the sound desk.", proof_type: "nfc_tap", place_id: "main-stage", xp: 100, img: IMG.nfc, config: { code: "AURORA-FRONT" } },
    ],
  },
  {
    id: "light-behind-the-stage", title: "The light behind the stage", form: "chain", brand: "Lumen", img: IMG.tunnel, xp: 300, points: 150, reward_id: "backstage-tour", featured: true,
    summary: "Five steps, in order. Finish before the festival closes.",
    story: "Lumen built a tunnel of light behind the Main Stage. Find it, tap in, be there when it goes dark, film it and share it.",
    on_fail: { retry: true, fallback_points: 150 },
    data: { prize_note: "For the first 20 fans who finish. After that, 150 points instead." },
    steps: [
      { title: "Find the place in the photo", summary: "A tunnel of glowing tubes. Pick it on the map or type the code on the sign.", proof_type: "photo_clue", place_id: "lumen", xp: 40, img: IMG.tunnel, config: { code: "LUMEN-TUNNEL", place_id: "lumen" } },
      { title: "Tap the post at Lumen", summary: "Hold your phone against the check-in post at the entrance.", proof_type: "nfc_tap", place_id: "lumen", xp: 40, img: IMG.nfc, config: { code: "LUMEN-POST" } },
      { title: "Be there when Lumen goes dark", summary: "Live moment. Open the app at Lumen while it is running.", proof_type: "live_moment", place_id: "lumen", xp: 80, img: IMG.friendsLight },
      { title: "Film ten seconds of the light", summary: "Video check by AI.", proof_type: "video_ai", place_id: "lumen", xp: 70, img: IMG.tunnel, config: { prompt: "A tunnel of glowing light tubes at night", pass: 0.8, review: 0.6, seconds: 10 } },
      { title: "Post it with #LumenAurora", summary: "A public post. Paste the link and we check the tag.", proof_type: "ugc_post", xp: 70, img: IMG.friendsLight, config: { hashtag: "#LumenAurora", network: "Instagram" } },
    ],
  },
  {
    id: "brisa-secret-recipe", title: "Brisa's secret recipe", form: "chain", brand: "Brisa", img: IMG.can, xp: 200, points: 120, reward_id: "brisa-can",
    summary: "Scan, codes, quiz, drop. Prize: a collectible Brisa can",
    story: "Three ingredients, one recipe. Start at the Brisa stand and work your way to the drop.",
    on_fail: { retry: true, fallback_points: 150 },
    steps: [
      { title: "Scan the QR at the Brisa stand", summary: "It is on the counter, next to the ice.", proof_type: "qr_scan", place_id: "brisa-stand", xp: 30, img: IMG.lemonade, config: { code: "BRISA-RECIPE" } },
      { title: "Find the code under the cap", summary: "Every Brisa cap has a word printed inside.", proof_type: "hidden_code", place_id: "brisa-stand", xp: 40, config: { code: "CITRUS-7" } },
      { title: "Guess the three ingredients", summary: "Three questions, 45 seconds. Two right answers pass.", proof_type: "timed_quiz", xp: 60, config: quiz(45, [
        { q: "Which citrus gives Brisa its bite?", options: ["Lime", "Yuzu", "Grapefruit", "Orange"], answer: 2 },
        { q: "Which herb is in the summer recipe?", options: ["Mint", "Basil", "Thyme", "Sage"], answer: 1 },
        { q: "What makes it fizz?", options: ["Tonic", "Sparkling spring water", "Soda syrup", "Ginger beer"], answer: 1 },
      ]) },
      { title: "Catch the drop", summary: "Fifty cans per drop. Open it while there are still some left.", proof_type: "limited_drop", place_id: "brisa-stand", xp: 70, config: { capacity: 50 } },
    ],
  },
  // ---------- collection ----------
  {
    id: "aurora-stages", title: "Aurora stages", form: "collection", img: IMG.smallStage, xp: 180, points: 100,
    summary: "Tap the post at each stage",
    story: "Six stages, any order. Tap the post at each one and stay for a song.",
    data: { tiers: [{ at: 3, name: "Half way", xp: 60, points: 30 }, { at: 6, name: "All six stages", xp: 120, points: 70 }] },
    steps: [
      { title: "Main Stage", summary: "The post is by the sound desk.", proof_type: "nfc_tap", place_id: "main-stage", xp: 30, img: IMG.fireworks, config: { code: "AURORA-MAIN" } },
      { title: "Small Stage", summary: "The post is left of the bar.", proof_type: "nfc_tap", place_id: "small-stage", xp: 30, img: IMG.smallStage, config: { code: "AURORA-SMALL" } },
      { title: "Forest Stage", summary: "The post is under the big oak.", proof_type: "nfc_tap", place_id: "forest-stage", xp: 30, img: IMG.dj, config: { code: "AURORA-FOREST" } },
      { title: "Lake Stage", summary: "The post is on the pier.", proof_type: "nfc_tap", place_id: "lake-stage", xp: 30, img: IMG.lake, config: { code: "AURORA-LAKE" } },
      { title: "Acoustic Tent", summary: "The post is at the entrance.", proof_type: "nfc_tap", place_id: "acoustic-tent", xp: 30, img: IMG.guitar, config: { code: "AURORA-TENT" } },
      { title: "Sunrise Deck", summary: "The post is at the top of the stairs.", proof_type: "nfc_tap", place_id: "sunrise-deck", xp: 30, img: IMG.crowd, config: { code: "AURORA-DECK" } },
    ],
  },
  {
    id: "city-murals", title: "City murals", form: "collection", img: IMG.mural, xp: 320, points: 160, reward_id: "nord-tee-prize",
    summary: "Tiers at 4, 6 and 8",
    story: "Eight walls across Bucharest. Stand in front of each one and take the photo.",
    data: { tiers: [
      { at: 4, name: "Bronze badge", xp: 80, points: 40, reward: "+80 XP and 40 points" },
      { at: 6, name: "Silver badge", xp: 160, points: 80, reward: "+160 XP and 80 points" },
      { at: 8, name: "Gold badge", xp: 320, points: 0, reward: "+320 XP and a Nord t-shirt" },
    ] },
    steps: [
      ["The Blue Heron", "By the lake wall", "blue-heron"], ["Grandma's Balcony", "Cotroceni", "mural-balcony"], ["Tram 21", "Old tram depot", "mural-tram-21"], ["Paper Boats", "21 min walk", "mural-paper-boats"],
      ["The Sleeping Fox", "34 min walk", "mural-sleeping-fox"], ["Sunflower Wall", "Floreasca", "mural-sunflower"], ["Two Swimmers", "Tineretului", "mural-two-swimmers"], ["Night Garden", "Old Town", "mural-night-garden"],
    ].map(([title, where, place]) => ({ title, summary: where, proof_type: "photo_ai", place_id: place, xp: 40, img: IMG.mural, config: { prompt: `The mural called ${title}, the whole wall in the frame`, pass: 0.8, review: 0.6 } })),
  },
  // ---------- season ----------
  {
    id: "aurora-summer", title: "Aurora Summer", form: "season", img: IMG.lake, xp: 0, points: 0,
    summary: "June to August. Five tiers of season XP.",
    story: "Every quest pays season XP. This season: live moments. Match the song at a stage and that quest pays double season XP.",
    data: {
      months: "June to August", days_left: 47,
      tiers: [
        { name: "Tier 1", xp: 500, reward: "100 points" },
        { name: "Tier 2", xp: 1200, reward: "A Brisa collectible can" },
        { name: "Tier 3", xp: 2200, reward: "A Nord t-shirt" },
        { name: "Tier 4", xp: 3500, reward: "Front-of-stage access" },
        { name: "Tier 5", xp: 5500, reward: "20% off next year's ticket" },
      ],
      chapters: [{ month: "June", name: "Warm-up", status: "Recap ready" }, { month: "July", name: "Aurora", status: "Now" }, { month: "August", name: "Afterglow", status: "August" }],
      other_seasons: [{ name: "Floralia Spring", note: "Ended in May. You reached tier 3." }, { name: "Polar Winter", note: "Opens on 1 December." }],
    },
    steps: [
      { title: "Play three days in a row", summary: "Any quest a day keeps the streak going.", proof_type: "streak", xp: 100, config: { days: 3 } },
    ],
  },
  // ---------- team ----------
  {
    id: "floralia-spring", title: "Floralia Spring", form: "team", img: IMG.leaves, xp: 300, points: 150,
    summary: "Fill the herbarium together. Team of 2 to 5.",
    story: "Fill the herbarium together. Twelve species, one photo each, anyone on the team can add one.",
    data: {
      size: 3, min: 2, max: 5, team_name: "Team Balcony", label: "Season",
      species: ["Cherry blossom", "Tulip", "Violet", "Oak leaf", "Daisy", "Primrose", "Bluebell", "Lily of the valley", "Buttercup", "Linden", "Magnolia", "Fern"],
      tiers: [{ name: "Tier 1", xp: 300, reward: "50 points each" }, { name: "Tier 2", xp: 800, reward: "A seed packet" }, { name: "Tier 3", xp: 1500, reward: "100 points each" }, { name: "Tier 4", xp: 2500, reward: "A Nord tote bag" }, { name: "Tier 5", xp: 4000, reward: "The Herbarium badge" }],
    },
    steps: [
      { title: "Gather your team", summary: "Three of you, at least. Add your friends to the team.", proof_type: "team", xp: 100, config: { size: 3 } },
      { title: "Add a plant", summary: "One clear photo of a leaf or a flower.", proof_type: "photo_ai", xp: 200, img: IMG.blossom, config: { prompt: "A single flower or leaf, close up", pass: 0.8, review: 0.6 } },
    ],
  },
  {
    id: "team-photo-at-lumen", title: "One photo with the whole team at Lumen", form: "team", brand: "Lumen", img: IMG.friendsLight, xp: 120, points: 60,
    summary: "+120 each. Everyone in the frame.",
    story: "Get the whole team in front of the light installation and take one photo. Everyone on the team gets the XP.",
    data: { size: 3, each: true },
    steps: [
      { title: "Get the team together", summary: "Three of you, at Lumen.", proof_type: "team", place_id: "lumen", xp: 40, config: { size: 3 } },
      { title: "Take the photo", summary: "All of you in front of the light.", proof_type: "photo_ai", place_id: "lumen", xp: 80, config: { prompt: "A group of friends in front of a light installation", pass: 0.8, review: 0.6 } },
    ],
  },
  // ---------- not live ----------
  {
    id: "late-show-at-the-lake-stage", title: "Late show at the Lake Stage", form: "daily", brand: "Brisa", status: "pending", img: IMG.lake, xp: 40, points: 25, reward_id: "brisa-can",
    summary: "Live moment, 90 seconds, a Brisa can for the first 50",
    story: "Be at the Lake Stage fifteen minutes before the closing fireworks and catch the moment.",
    on_fail: { retry: false, fallback_points: 25 },
    data: { submitted_by: "Dana Marin", submitted_note: "Prize stock confirmed by Brisa, 50 cans", where: "Lake Stage, within 60 m", proof: "Live moment, 90 seconds" },
    steps: [
      { title: "Be at the Lake Stage for the late show", summary: "Live moment, 90 seconds.", proof_type: "live_moment", place_id: "lake-stage", xp: 40 },
    ],
  },
  {
    id: "sunrise-run-with-nord", title: "Sunrise run with Nord", form: "weekly", brand: "Nord", status: "pending", img: IMG.runners, xp: 90, points: 50, reward_id: "nord-15",
    summary: "The lakeside loop before the gates open",
    story: "Three kilometres around the lake before breakfast, with a check-in at the Sunrise Deck.",
    data: { submitted_by: "Mara Stan", submitted_note: "Voucher stock shared with 10 km with Nord" },
    steps: [
      { title: "Run the lakeside loop", summary: "About 3 km, tracker on.", proof_type: "movement", xp: 60, config: { steps: 3500 } },
      { title: "Check in at the Sunrise Deck", summary: "We check that you are on the deck.", proof_type: "gps_geofence", place_id: "sunrise-deck", xp: 30 },
    ],
  },
  {
    id: "polar-market-passport", title: "Polar Market passport", form: "collection", brand: "Polar Market", status: "draft", img: IMG.winter, xp: 240, points: 120,
    summary: "Opens in December",
    story: "A stamp from the crew at every stall of the winter market.",
    steps: [
      { title: "Warm your hands at stall 7", summary: "Ask the crew for a stamp.", proof_type: "crew_scan", xp: 40, config: { code: "POLAR-7" } },
      { title: "Taste the mulled drink at stall 12", summary: "Ask the crew for a stamp.", proof_type: "crew_scan", xp: 40, config: { code: "POLAR-12" } },
      { title: "Find the gingerbread stall", summary: "Ask the crew for a stamp.", proof_type: "crew_scan", xp: 40, config: { code: "POLAR-3" } },
    ],
  },
  {
    id: "polar-winter", title: "Polar Winter", form: "season", status: "paused", img: IMG.winter, xp: 0, points: 0,
    summary: "24 doors, one a day",
    story: "Open a door a day at the Polar Market. Miss one and a freeze covers it.",
    data: { tiers: [{ name: "7 days", xp: 100, reward: "+100 XP" }, { name: "14 days", xp: 200, reward: "+200 XP and a freeze" }, { name: "24 days", xp: 400, reward: "The Polar Winter badge and a mulled drink" }], doors: 24 },
    steps: [
      { title: "Open seven doors in a row", summary: "One door a day.", proof_type: "streak", xp: 100, config: { days: 7 } },
    ],
  },
];

export const badges = [
  { id: "city-murals", name: "City murals", description: "Bronze at 4 walls, Silver at 6, Gold at 8.", icon: "brush", colour: "#ff5b3a", data: { collection: "city-murals", steps: 4 } },
  { id: "one-full-week", name: "One full week", description: "7 days in a row.", icon: "flame", colour: "#ffc83a", data: { streak: 7 } },
  { id: "first-chain", name: "First chain", description: "Finish Road to Aurora.", icon: "link", colour: "#d4ff3a", data: { quest: "road-to-aurora" } },
  { id: "front-row-ears", name: "Front row ears", description: "5 audio matches at a stage.", icon: "ear", colour: "#8c6bff", data: { proof: "audio_match", count: 5 } },
  { id: "good-company", name: "Good company", description: "Brought 3 friends.", icon: "users", colour: "#4cd3ff", data: { friends: 3 } },
  { id: "polar-winter", name: "Polar Winter", description: "Open all 24 doors.", icon: "snow", colour: "#4cd3ff", data: { quest: "polar-winter" } },
  { id: "herbarium", name: "Herbarium", description: "Floralia, 12 species.", icon: "leaf", colour: "#d4ff3a", data: { quest: "floralia-spring" } },
  { id: "top-100", name: "Top 100", description: "Season leaderboard.", icon: "trophy", colour: "#ffc83a", data: { rank: 100 } },
  { id: "all-six-stages", name: "All six stages", description: "Tap in at every Aurora stage.", icon: "stage", colour: "#ff5b3a", data: { collection: "aurora-stages", steps: 6 } },
  { id: "early-bird", name: "Early bird", description: "Through the gate in the first hour.", icon: "sun", colour: "#8c6bff", data: { quest: "first-through-the-gate" } },
];

export const fanList = [
  { key: "ana", first: "Ana", last: "Ionescu", colour: "#d4ff3a", xp: 2180, season: 1340, points: 640, streak: 6, freezes: 2, code: "ANA-2180", tastes: ["Live music", "Street art", "Coffee", "Running"], joined: 60 },
  { key: "ioana", first: "Ioana", last: "Radu", colour: "#8c6bff", xp: 3420, season: 1620, points: 910, streak: 9, code: "IOANA-77", tastes: ["Live music", "Gardens", "Photography"], joined: 4 },
  { key: "vlad", first: "Vlad", last: "Munteanu", colour: "#4cd3ff", xp: 1960, season: 960, points: 480, streak: 3, code: "VLAD-314", tastes: ["Electronic", "Running", "Street food"], joined: 50 },
  { key: "matei", first: "Matei", last: "Stoica", colour: "#ffc83a", xp: 3110, season: 910, points: 1240, streak: 5, code: "MATEI-52", tastes: ["Running", "Coffee", "Indie"], joined: 70 },
  { key: "dan", first: "Dan", last: "Petrescu", colour: "#ff5b3a", xp: 340, season: 340, points: 120, streak: 1, code: "DAN-908", tastes: ["Street food", "Pop"], joined: 6 },
  { key: "ruxi", first: "Ruxi", last: "Enache", colour: "#ff5b3a", xp: 1480, season: 1105, points: 365, streak: 4, code: "RUXI-21", tastes: ["Pop", "Photography", "Markets"], joined: 33 },
  { key: "elena", first: "Elena", last: "Dumitru", colour: "#8c6bff", xp: 820, season: 610, points: 210, streak: 2, code: "ELENA-64", tastes: ["Coffee", "Gardens"], joined: 21 },
  { key: "bogdan", first: "Bogdan", last: "Ilie", colour: "#4cd3ff", xp: 7640, season: 2480, points: 2150, streak: 21, freezes: 3, code: "BOGDAN-9", tastes: ["Electronic", "Running", "Live music"], joined: 90 },
  { key: "mara", first: "Mara", last: "Georgescu", colour: "#ffc83a", xp: 4580, season: 1890, points: 1320, streak: 12, code: "MARA-430", tastes: ["Indie", "Street art", "Coffee"], joined: 80 },
  { key: "tudor", first: "Tudor", last: "Pavel", colour: "#d4ff3a", xp: 1240, season: 720, points: 95, streak: 0, code: "TUDOR-18", tastes: ["Street art", "Pop"], joined: 12 },
  { key: "irina", first: "Irina", last: "Neagu", colour: "#ff5b3a", xp: 2660, season: 1410, points: 540, streak: 7, code: "IRINA-73", tastes: ["Gardens", "Live music", "Markets"], joined: 44 },
  { key: "sorin", first: "Sorin", last: "Voicu", colour: "#8c6bff", xp: 560, season: 430, points: 60, streak: 1, code: "SORIN-06", tastes: ["Electronic"], joined: 9 },
  { key: "andrei", first: "Andrei", last: "Constantin", colour: "#4cd3ff", xp: 980, season: 880, points: 150, streak: 0, code: "ANDREI-41", tastes: ["Pop", "Street food"], joined: 5, status: "hold" },
];

export const artists = {
  "Luna Vale": { genre: "Indie folk", img: IMG.guitar, about: "Quiet songs for loud places." },
  "Mono Fjord": { genre: "House", img: IMG.dj, about: "Four hours of warm house, usually without a break." },
  "Ilinca Rae": { genre: "Pop", img: IMG.singer, about: "Coral Light went everywhere this summer." },
  "Soft Thunder": { genre: "Electronic", img: IMG.fireworks, about: "Live electronics and a wall of light." },
  "Lumen goes dark": { genre: "Live moment", img: IMG.tunnel, about: "Sixty seconds without light. Be there." },
  "Closing fireworks": { genre: "Finale", img: IMG.fireworks, about: "The last ten minutes over the lake." },
  "Tall Grass": { genre: "Acoustic", img: IMG.smallStage, about: "Two guitars and a field recorder." },
  "Vera Sol": { genre: "Soul", img: IMG.singer, about: "A seven piece band and one very big voice." },
  "Kilo Marin": { genre: "Techno", img: IMG.dj, about: "Late, fast and precise." },
  "Hollow Coast": { genre: "Ambient", img: IMG.lake, about: "Slow sets for the lake at dusk." },
  "North Pine": { genre: "Indie rock", img: IMG.guitar, about: "Three chords, well chosen." },
  "Odd Harbor": { genre: "Synth pop", img: IMG.crowd, about: "Drum machines and choruses." },
  "The Lanterns": { genre: "Folk", img: IMG.smallStage, about: "Harmonies from a small town choir." },
};

// newest first; the seed spreads them over the last hours
export const feedLines = [
  { kind: "quest", fan: "ioana", text: "found the light behind the stage" },
  { kind: "quest", fan: "vlad", text: "tapped in at the Lake Stage" },
  { kind: "live", fan: "ruxi", text: "caught the live moment" },
  { kind: "quest", fan: "matei", text: "cracked Brisa's secret recipe" },
  { kind: "quest", fan: "dan", text: "visited 6 of 6 stages" },
  { kind: "reward", fan: "ioana", text: "won a backstage tour" },
  { kind: "quest", text: "finished Brisa Sunset Sip" },
  { kind: "level", fan: "mara", text: "reached Gold" },
  { kind: "quest", text: "finished Three questions on the tram" },
  { kind: "reward", text: "picked up a Brisa collectible can" },
  { kind: "quest", text: "matched Paper Lanterns at the Small Stage" },
  { kind: "quest", fan: "elena", text: "scanned in at the Main Gate" },
  { kind: "live", text: "was there when Lumen went dark" },
  { kind: "quest", text: "finished The code on the receipt" },
  { kind: "reward", fan: "matei", text: "bought a Nord tote bag" },
  { kind: "quest", fan: "bogdan", text: "finished Road to Aurora" },
  { kind: "level", fan: "bogdan", text: "reached Platinum" },
  { kind: "quest", text: "added the Sunflower Wall to City murals" },
  { kind: "quest", fan: "irina", text: "finished 10 km with Nord" },
  { kind: "reward", fan: "irina", text: "won 15% off at Nord" },
  { kind: "quest", text: "tapped in at the Forest Stage" },
  { kind: "quest", fan: "vlad", text: "finished Aurora stages" },
  { kind: "live", text: "caught the live moment at Lumen" },
  { kind: "quest", text: "finished Catch Luna Vale at the Small Stage" },
  { kind: "reward", text: "won front-of-stage access" },
  { kind: "quest", fan: "ruxi", text: "found the code under the cap" },
  { kind: "level", fan: "ana", text: "reached Silver" },
  { kind: "quest", text: "finished First through the gate" },
  { kind: "quest", fan: "tudor", text: "sent a mural photo for City murals" },
  { kind: "reward", text: "picked up a free espresso at Mar Cafe" },
  { kind: "reward", fan: "ruxi", text: "collected Brisa collectible can" },
  { kind: "level", fan: "ioana", text: "reached Gold" },
  { kind: "reward", fan: "bogdan", text: "collected Front-of-stage access" },
  { kind: "reward", text: "collected Brisa can" },
  { kind: "level", fan: "matei", text: "reached Gold" },
  { kind: "reward", fan: "mara", text: "collected 15% off at Nord" },
  { kind: "level", fan: "vlad", text: "reached Silver" },
  { kind: "reward", text: "collected Nord tote bag" },
  { kind: "level", fan: "irina", text: "reached Silver" },
  { kind: "reward", fan: "elena", text: "collected A free espresso" },
];
