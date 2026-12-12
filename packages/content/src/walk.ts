import type { Alley, WalkMinutes } from '@sidequest/contracts';

// Demo scenarios §1.3: the alleys the map draws, each labelled with its walkMinutes.
// The other pairs are walked over these (their minutes are the shortest path).
export const alleys: Alley[] = [
  { from: 'A', to: 'B' },
  { from: 'A', to: 'E' },
  { from: 'B', to: 'C' },
  { from: 'B', to: 'E' },
  { from: 'C', to: 'D' },
  { from: 'C', to: 'E' },
  { from: 'D', to: 'E' },
  { from: 'D', to: 'F' },
  { from: 'E', to: 'F' },
  { from: 'E', to: 'G' },
  { from: 'F', to: 'G' },
];

// Demo scenarios §1.6: walking minutes between zone centres, symmetric, 0 inside a zone.
export const walkMinutes: WalkMinutes = {
  A: { A: 0, B: 4, C: 6, D: 7, E: 5, F: 10, G: 9 },
  B: { A: 4, B: 0, C: 4, D: 5, E: 3, F: 8, G: 7 },
  C: { A: 6, B: 4, C: 0, D: 3, E: 4, F: 7, G: 8 },
  D: { A: 7, B: 5, C: 3, D: 0, E: 2, F: 6, G: 6 },
  E: { A: 5, B: 3, C: 4, D: 2, E: 0, F: 6, G: 4 },
  F: { A: 10, B: 8, C: 7, D: 6, E: 6, F: 0, G: 5 },
  G: { A: 9, B: 7, C: 8, D: 6, E: 4, F: 5, G: 0 },
};
