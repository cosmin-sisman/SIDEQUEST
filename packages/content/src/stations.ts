import type { Station } from '@sidequest/contracts';

// Demo scenarios §1.2–1.5: six tablets at the festival, one in the city for the quest before it.
export const stations: Station[] = [
  { id: 'st-pulse', name: 'Pulse stand', zoneId: 'D', brandId: 'pulse' },
  { id: 'st-volta', name: 'Volta tent', zoneId: 'C', brandId: 'volta' },
  { id: 'st-sonic', name: 'Sonic booth', zoneId: 'F', brandId: 'sonic' },
  { id: 'st-taco', name: 'Taco Lab', zoneId: 'B', brandId: 'taco-lab' },
  { id: 'st-padure', name: 'Forest Stage QR', zoneId: 'F', brandId: null },
  { id: 'st-shuttle', name: 'Night shuttle', zoneId: 'A', brandId: null },
  { id: 'st-volta-store', name: 'Volta Store · Piața Romană', zoneId: null, brandId: 'volta' }, // english-check: allow — a proper name keeps its Romanian spelling
];
