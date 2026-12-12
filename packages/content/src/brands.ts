import type { Brand } from '@sidequest/contracts';

// Invented brands. targetCheckinsPerHour is invented too: the documents give no target.
export const brands: Brand[] = [
  { id: 'pulse', name: 'Pulse Drinks', category: 'drinks', isAlcohol: false, targetCheckinsPerHour: 40 },
  { id: 'volta', name: 'Volta Mobile', category: 'telecom', isAlcohol: false, targetCheckinsPerHour: 30 },
  { id: 'sonic', name: 'Sonic', category: 'audio', isAlcohol: false, targetCheckinsPerHour: 25 },
  { id: 'taco-lab', name: 'Taco Lab', category: 'food', isAlcohol: false, targetCheckinsPerHour: 30 },
];
