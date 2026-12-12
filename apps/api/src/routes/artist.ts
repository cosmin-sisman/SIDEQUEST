import { get } from './route';

export const artistRoutes = [get('/api/artists/:artistId/stats', ['artist', 'organizer'], 'artist', 'stats')];
