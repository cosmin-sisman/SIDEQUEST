import { CampaignRequest, PatchQuestRequest, PatchZoneRequest, type AdminFlowResponse, type PatchZoneResponse, type ZoneDensity } from '@sidequest/contracts';
import { HttpError } from '../errors';
import { get, patch, post, type DomainApp } from './route';
import type { Actor } from '@sidequest/contracts';

const need = (app: DomainApp, slice: string, name: string) => {
  const fn = app[slice]?.[name];
  if (!fn) throw new HttpError('not_implemented', `${slice}.${name} is not built yet.`);
  return fn;
};

/** PATCH /api/admin/zones/:zoneId sets the place limit (campaign), the density override (org), or both, then reads both back. */
async function patchZone(app: DomainApp, actor: Actor, input: Record<string, unknown>): Promise<PatchZoneResponse> {
  const zoneId = input.zoneId as string;
  if (input.maxPeople !== undefined) await need(app, 'campaign', 'setZoneLimit')(actor, { zoneId, maxPeople: input.maxPeople });
  if (input.densityOverride !== undefined) await need(app, 'org', 'setZoneDensity')(actor, { zoneId, rho: input.densityOverride });
  const flow = (await need(app, 'campaign', 'flow')(actor, undefined)) as AdminFlowResponse;
  const densities = (await need(app, 'org', 'density')(actor, undefined)) as ZoneDensity[];
  const density = densities.find((d) => d.zoneId === zoneId);
  return {
    zoneId,
    maxPeople: flow.zones.find((z) => z.zoneId === zoneId)?.maxPeople ?? null,
    densityOverride: density?.overridden ? density.rho : null,
  };
}

export const campaignRoutes = [
  patch('/api/admin/zones/:zoneId', ['organizer'], 'campaign', 'setZoneLimit', { body: PatchZoneRequest, call: patchZone }),
  patch('/api/admin/quests/:questId', ['organizer'], 'campaign', 'setQuestLimit', { body: PatchQuestRequest }),
  post('/api/admin/quests/:questId/campaign', ['organizer'], 'campaign', 'setCampaign', { body: CampaignRequest }),
  get('/api/admin/flow', ['organizer'], 'campaign', 'flow'),
  get('/api/admin/overview', ['organizer'], 'campaign', 'overview'),
];
