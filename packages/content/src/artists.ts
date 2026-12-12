import type { Artist } from '@sidequest/contracts';

// Invented artists. Edit freely: concerts point at these ids.
export const artists: Artist[] = [
  { id: 'dora-vant', name: 'Dora Vânt', genres: ['pop'] }, // english-check: allow — a proper name keeps its Romanian spelling
  { id: 'kaspian', name: 'Kaspian', genres: ['electronic'] },
  { id: 'sora-mica', name: 'Sora Mică', genres: ['pop', 'indie'] }, // english-check: allow — a proper name keeps its Romanian spelling
  { id: 'elektra-9', name: 'Elektra 9', genres: ['techno'] },
  { id: 'mirko-sol', name: 'Mirko Sol', genres: ['house'] },
  { id: 'ostra', name: 'Ostra', genres: ['indie', 'hiphop'] },
  { id: 'vela', name: 'Vela', genres: ['house', 'electronic'] },
  { id: 'nova-kairo', name: 'Nova Kairo', genres: ['hiphop', 'trap'] },
  { id: 'lumen', name: 'Lumen', genres: ['electronic', 'house'] },
  { id: 'tavi-drum', name: 'Tavi Drum', genres: ['drum-and-bass'] },
  { id: 'iris-vale', name: 'Iris Vale', genres: ['indie'] },
  { id: 'cobalt-days', name: 'Cobalt Days', genres: ['rock'] },
  { id: 'talia-nord', name: 'Talia Nord', genres: ['pop'] },
  { id: 'rhea-lune', name: 'Rhea Lune', genres: ['techno'] },
  { id: 'marin-ecou', name: 'Marin Ecou', genres: ['hiphop'] },
];
