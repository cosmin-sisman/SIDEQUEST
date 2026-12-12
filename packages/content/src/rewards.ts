import type { Reward } from '@sidequest/contracts';

// Demo scenarios §1.7. Chain rewards are linked from chains.ts, single-quest rewards from quests.ts (rewardId).
export const rewards: Reward[] = [
  { id: 'r-fast-lane', name: 'Fast lane at the entrance', description: 'Skip the entrance queue once.', kind: 'claim', stock: 200, brandId: null },
  { id: 'r-tshirt', name: 'Aurora 2027 T-shirt', description: 'The festival T-shirt, at the merch tent.', kind: 'claim', stock: 150, brandId: null },
  { id: 'r-smoothie', name: 'Free smoothie', description: 'One smoothie at the Pulse stand.', kind: 'claim', stock: 400, brandId: 'pulse' },
  { id: 'r-taco', name: 'Free taco', description: 'One taco at Taco Lab.', kind: 'claim', stock: 120, brandId: 'taco-lab' },
  { id: 'r-locker', name: 'A locker for the night', description: 'One locker with a charger inside, next to the Entrance.', kind: 'claim', stock: 120, brandId: null },
  { id: 'r-next', name: 'First-day price, next chapter', description: 'The first-day ticket price, held for you at the next festival you pick.', kind: 'claim', stock: 500, brandId: null },
];
