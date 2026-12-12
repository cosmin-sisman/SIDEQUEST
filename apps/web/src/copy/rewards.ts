// The Rewards tab's own lines (scenario D11). Shared fan words (title, points, codes) live in copy/fan.ts.

export const rewards = {
  loading: 'Loading your rewards…',
  error: 'Could not load your rewards. Try again.',

  readyTitle: 'Ready for you',
  lockedTitle: 'Still locked',
  usedTitle: 'Used',

  fromQuest: (quest: string) => `From: ${quest}`,
  fromChain: (chain: string) => `Chain: ${chain}`,
  unlocksWith: (quest: string) => `Unlocks with: ${quest}`,
  finishChain: (chain: string) => `Finish the chain “${chain}”`,
  raffle: 'Raffle',

  gettingCode: 'Getting your code…',
  worksOnce: 'It works once.',
  claimErrors: {
    reward_locked: 'This reward is still locked.',
    out_of_stock: 'This reward has run out.',
    fallback: 'Could not get the code. Try again.',
  } as Record<string, string>,
} as const
