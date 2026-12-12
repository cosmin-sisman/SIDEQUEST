// The fan's check-in result, after the phone camera opens the QR link (scenario D10–D14).
// English; the scenario's Romanian messages are translated with their meaning and numbers.

export const checkin = {
  checkingIn: 'Checking you in…',
  needSession: 'Join SIDEQUEST first, then we check you in.',
  joinButton: 'Join and check in',

  pointsTitle: (points: number) => `+${points} points`,
  total: (points: number) => `Total ${points}`,
  doubleReason: '2× points: quiet zone',
  chainTitle: (name: string) => name,
  chainFallback: 'Chain',
  rewardUnlocked: (name: string) => `Reward unlocked: ${name}`,
  getCode: 'Get the code',
  gettingCode: 'Getting your code…',
  yourCode: 'Show this code at the stand',
  codeError: 'Could not get the code. Try again from Rewards.',
  toNow: 'Back to Now',

  refusedTitle: 'No points this time',
  errors: {
    invalid_token:
      'The QR has expired. The code on the tablet changes every 20 seconds. Scan it again, from the tablet.',
    already_done: "You've been here already. You got the points for this station's quest.",
    quest_paused: 'The zone is full right now. The quest is paused while it is crowded. Come back in a bit; you might catch 2×.',
    no_places:
      'The places are taken. This quest has a limited number of people. Next time tap “Start quest” so we hold your place.',
    outside_window: 'This quest is not open right now.',
    out_of_stock: 'This quest has run out.',
    no_active_quest: 'This station has no quest open right now.',
    network: 'No signal. We could not send the check-in. Type the 6-character code from the tablet in Quests.',
    fallback: 'Something went wrong with the check-in. Try again.',
  } as Record<string, string>,
} as const
