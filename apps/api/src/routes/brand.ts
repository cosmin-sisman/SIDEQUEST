import { get } from './route';

export const brandRoutes = [get('/api/brands/:brandId/stats', ['brand', 'organizer'], 'brand', 'stats')];
