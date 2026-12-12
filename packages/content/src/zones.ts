import type { Zone } from '@sidequest/contracts';

// Demo scenarios §1.4. Every stage is a zone (C, F, G). baseRho is the simulated density with nothing playing.
export const zones: Zone[] = [
  { id: 'A', name: 'Entrance', capacity: 3000, baseRho: 0.3 },
  { id: 'B', name: 'Food trucks', capacity: 1200, baseRho: 0.35 },
  { id: 'C', name: 'Main Stage', capacity: 6000, baseRho: 0.3 },
  { id: 'D', name: 'Pulse Zone', capacity: 1000, baseRho: 0.3 },
  { id: 'E', name: 'Food court', capacity: 1500, baseRho: 0.35 },
  { id: 'F', name: 'Forest Stage', capacity: 2000, baseRho: 0.25 },
  { id: 'G', name: 'Lake Stage', capacity: 1500, baseRho: 0.25 },
];
