import type { Concert } from '@sidequest/contracts';

// Saturday 2027-07-10 (s-01…s-10) is the schedule of demo scenarios §1.8; Sunday (s-11…s-16) is invented.
// Times are Bucharest summer time (+03:00). Popularity (0–1) drives the simulated density.
export const concerts: Concert[] = [
  // Saturday
  { id: 's-01', artistId: 'dora-vant', stageId: 'lac', start: '2027-07-10T17:00:00+03:00', end: '2027-07-10T18:00:00+03:00', popularity: 0.3 },
  { id: 's-02', artistId: 'kaspian', stageId: 'padure', start: '2027-07-10T18:00:00+03:00', end: '2027-07-10T19:00:00+03:00', popularity: 0.4 },
  { id: 's-03', artistId: 'sora-mica', stageId: 'mare', start: '2027-07-10T18:30:00+03:00', end: '2027-07-10T19:30:00+03:00', popularity: 0.5 },
  { id: 's-04', artistId: 'elektra-9', stageId: 'lac', start: '2027-07-10T19:00:00+03:00', end: '2027-07-10T20:00:00+03:00', popularity: 0.4 },
  { id: 's-05', artistId: 'mirko-sol', stageId: 'mare', start: '2027-07-10T20:00:00+03:00', end: '2027-07-10T21:15:00+03:00', popularity: 0.7 },
  { id: 's-06', artistId: 'ostra', stageId: 'padure', start: '2027-07-10T21:00:00+03:00', end: '2027-07-10T22:40:00+03:00', popularity: 0.75 },
  { id: 's-07', artistId: 'vela', stageId: 'lac', start: '2027-07-10T21:30:00+03:00', end: '2027-07-10T22:30:00+03:00', popularity: 0.6 },
  { id: 's-08', artistId: 'nova-kairo', stageId: 'mare', start: '2027-07-10T22:00:00+03:00', end: '2027-07-10T23:30:00+03:00', popularity: 0.9 },
  { id: 's-09', artistId: 'lumen', stageId: 'padure', start: '2027-07-10T23:00:00+03:00', end: '2027-07-11T00:00:00+03:00', popularity: 0.6 },
  { id: 's-10', artistId: 'tavi-drum', stageId: 'lac', start: '2027-07-10T23:00:00+03:00', end: '2027-07-11T00:30:00+03:00', popularity: 0.5 },
  // Sunday
  { id: 's-11', artistId: 'talia-nord', stageId: 'lac', start: '2027-07-11T18:00:00+03:00', end: '2027-07-11T19:00:00+03:00', popularity: 0.4 },
  { id: 's-12', artistId: 'iris-vale', stageId: 'padure', start: '2027-07-11T19:00:00+03:00', end: '2027-07-11T20:00:00+03:00', popularity: 0.5 },
  { id: 's-13', artistId: 'cobalt-days', stageId: 'mare', start: '2027-07-11T20:00:00+03:00', end: '2027-07-11T21:15:00+03:00', popularity: 0.6 },
  { id: 's-14', artistId: 'marin-ecou', stageId: 'padure', start: '2027-07-11T21:00:00+03:00', end: '2027-07-11T22:15:00+03:00', popularity: 0.6 },
  { id: 's-15', artistId: 'rhea-lune', stageId: 'lac', start: '2027-07-11T21:30:00+03:00', end: '2027-07-11T22:30:00+03:00', popularity: 0.5 },
  { id: 's-16', artistId: 'lumen', stageId: 'mare', start: '2027-07-11T22:30:00+03:00', end: '2027-07-12T00:00:00+03:00', popularity: 0.8 },
];
