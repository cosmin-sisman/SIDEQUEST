import type { Chain } from '@sidequest/contracts';

// A chain is complete when every quest with its chainId is done (quests.ts).
export const chains: Chain[] = [
  { id: 'drum', name: 'Road to Aurora', phase: 'pre', rewardId: 'r-fast-lane' },
  { id: 'ready', name: 'Ready to go', phase: 'pre', rewardId: 'r-locker' },
  { id: 'sambata', name: 'Saturday at Aurora', phase: 'festival', rewardId: 'r-tshirt' },
  { id: 'after', name: 'The road goes on', phase: 'after', rewardId: 'r-next' },
];
