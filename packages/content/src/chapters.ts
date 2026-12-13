import type { Chapter } from '@sidequest/contracts';

// Invented festivals: the season after Aurora. Dates are months only, on purpose.
export const chapters: Chapter[] = [
  { id: 'white-tide', name: 'White Tide', when: 'August 2027', where: 'On the beach', tagline: 'Sunrise sets, sand in your shoes.', genres: ['house', 'electronic', 'indie'] },
  { id: 'city-lines', name: 'City Lines', when: 'September 2027', where: 'Seven courtyards in the city', tagline: 'Small stages behind doors you never opened.', genres: ['indie', 'hiphop', 'pop'] },
  { id: 'ember', name: 'Ember', when: 'December 2027', where: 'An old tram depot', tagline: 'The warm one, in the coldest month.', genres: ['techno', 'drum-and-bass', 'rock'] },
];
