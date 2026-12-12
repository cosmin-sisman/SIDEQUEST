// Every word of the fan app, in English (the owner's decision). A later Romanian pass edits
// only this file. Numbers and names come in as arguments.

export const fan = {
  tabs: { now: 'Now', quests: 'Quests', schedule: 'Schedule', rewards: 'Rewards' },

  join: {
    title: 'The festival, as a game.',
    lead: 'Three steps, no install. Your nickname is all we need.',
    nickname: 'Your nickname',
    nicknameHint: '2 to 20 characters',
    genres: 'What do you listen to?',
    artists: 'Artists you follow',
    adult: 'I am 18 or older',
    consent: 'I agree to the festival terms and to SIDEQUEST using my check-ins to plan my night',
    submit: 'Enter the festival',
    submitFromQr: 'Enter and get the points',
    step: (n: number) => `Step ${n} of 3`,
  },

  now: {
    hello: (nickname: string) => `Hi, ${nickname}`,
    whereAreYou: 'Where are you?',
    youAreIn: (zone: string) => `You are in ${zone}`,
    change: 'Change',
    nextSet: 'Next in your schedule',
    eta: (inMin: number, walkMin: number) => `in ${inMin} min · ${walkMin} min walk`,
    noNextSet: 'No concert from your schedule in the next two hours.',
    pickConcerts: 'Choose concerts',
    top: 'Top 3 now',
    topEmpty: 'Nothing fits before your next concert. Check back in a few minutes.',
    paused: 'Paused',
    pausedNote: {
      zone_full: 'Full now · back when it clears',
      organizer: 'Stopped by the festival',
      no_places: 'No places left',
    } as Record<string, string>,
    meta: (parts: (string | null | undefined)[]) => parts.filter(Boolean).join(' · '),
    walk: (min: number) => `${min} min`,
    invite: {
      label: 'The festival invites you',
      placesLeft: (n: number) => (n === 1 ? '1 place left' : `${n} places left`),
      start: 'Start quest',
      notNow: 'Not now',
    },
    hold: {
      title: 'Quest started',
      goTo: (place: string) => `Head to ${place}.`,
      until: (time: string) => `Your place is held until ${time}.`,
      giveUp: 'Give up my place',
    },
    pickZoneFirst: 'Tell us where you are to see what fits before your next concert.',
  },

  quests: {
    title: 'Quests',
    before: 'Before the festival',
    during: 'At the festival',
    after: 'After',
    chainReward: (reward: string) => `At the end: ${reward}`,
    done: 'Done',
    markDone: 'I did it',
    start: 'Start quest',
    started: 'Started',
    paused: 'Paused',
    unavailable: {
      outside_window: 'Not open now',
      out_of_stock: 'All gone',
      too_young: '18+ only',
      zone_full: 'Zone full now',
      organizer: 'Stopped by the festival',
      no_places: 'No places left',
    } as Record<string, string>,
    cameraFails: 'Camera not working?',
    codeHint: 'Type the 6-character code under the QR on the tablet.',
    codeSubmit: 'Check in',
    earned: (points: number, total: number) => `+${points} points · ${total} in total`,
    doublePoints: '2× points: quiet zone',
    chainStep: (name: string, done: number, total: number) => `${name}: ${done} of ${total}`,
    unlocked: (reward: string) => `Reward unlocked: ${reward}`,
    where: { app: 'In the app', city: 'In the city' },
    back: 'All quests',
    /** Where an in-app step of the road is done. */
    open: { '/blind': 'Start listening', '/people': 'Open People', '/now': 'Open' } as Record<string, string>,
    moment: 'It starts when the festival calls. Keep the app close.',
  },

  schedule: {
    title: 'Schedule',
    lead: 'Mark the concerts you want. Now plans your quests around them.',
    progress: (n: number, target: number) => `${Math.min(n, target)} of ${target} chosen`,
    bonus: (points: number) => `Choose 5 concerts: +${points}`,
    add: 'Add',
    added: 'Added',
  },

  rewards: {
    title: 'Rewards',
    points: 'Your points',
    locked: 'Locked',
    getCode: 'Get the code',
    showCode: 'Show this code at the stand',
    used: 'Used',
    left: (n: number) => `${n} left`,
    empty: 'Rewards appear here as you complete quests.',
  },

  errors: {
    invalid_token: 'The QR has expired. The code on the tablet changes every 20 seconds. Scan it again from the tablet.',
    already_done: 'You have been here already. You got the points for this station’s quest.',
    quest_paused: 'The zone is full now. The quest is paused while it is crowded. Come back in a bit; you might catch 2×.',
    no_places:
      'The places are taken. This quest has a limited number of people. Next time tap “Start quest” so we hold your place.',
    network: 'No signal. We could not send the check-in. Type the 6-character code from the tablet in Quests.',
    outside_window: 'This quest is not open now.',
    unauthorized: 'Join the festival first.',
    generic: 'Something went wrong. Try again.',
  } as Record<string, string>,
} as const

/** The copy for an API error code, or the generic line. */
export const errorText = (code: string | undefined) => (code && fan.errors[code]) || fan.errors.generic!
