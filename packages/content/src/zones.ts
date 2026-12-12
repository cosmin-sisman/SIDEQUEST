import type { Zone } from '@sidequest/contracts';

// Demo scenarios §1.4. Every stage is a zone (C, F, G). baseRho is the simulated density with nothing playing.
// x, y: the centre on the schematic map (§1.3, a 1000 × 760 canvas, not to scale). D is the document's
// (630, 266); the others follow the drawing's layout, about 55–65 px per walking minute.
export const zones: Zone[] = [
  { id: 'A', name: 'Entrance', capacity: 3000, baseRho: 0.3, x: 100, y: 260 },
  { id: 'B', name: 'Food trucks', capacity: 1200, baseRho: 0.35, x: 320, y: 260 },
  { id: 'C', name: 'Main Stage', capacity: 6000, baseRho: 0.3, x: 500, y: 110 },
  { id: 'D', name: 'Pulse Zone', capacity: 1000, baseRho: 0.3, x: 630, y: 266 },
  { id: 'E', name: 'Food court', capacity: 1500, baseRho: 0.35, x: 470, y: 380 },
  { id: 'F', name: 'Forest Stage', capacity: 2000, baseRho: 0.25, x: 830, y: 540 },
  { id: 'G', name: 'Lake Stage', capacity: 1500, baseRho: 0.25, x: 520, y: 620 },
];
