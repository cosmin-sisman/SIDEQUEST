// The organizer screens' reads and writes. Every write refreshes the reads it changes; the
// live bus refreshes the other tabs (and, through SSE, the other devices).

import {
  AdminFlowResponse,
  AdminOverviewResponse,
  CampaignResponse,
  Clock,
  FanRecap,
  Festival,
  FraudFlagView,
  FraudFlagsResponse,
  GetDensityResponse,
  PatchConcertResponse,
  PatchQuestResponse,
  PatchZoneResponse,
  SetClockResponse,
  UgcStatus,
  UgcSubmission,
  CrowdResponse,
  MomentView,
  OrgJourney,
  type FraudDecideRequest,
  type MomentRequest,
  type UgcModerateRequest,
  type PatchZoneRequest,
  type SetClockRequest,
} from '@sidequest/contracts'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import { api } from '@/api/client'

const as = 'organizer' as const

export const keys = {
  festival: ['festival'],
  clock: ['org', 'clock'],
  density: ['org', 'density'],
  flow: ['admin', 'flow'],
  overview: ['admin', 'overview'],
  fraud: ['admin', 'fraud'],
  fanRecap: ['org', 'fan-recap'],
  ugc: ['org', 'ugc'],
  journey: ['org', 'journey'],
} as const

/** Simulated density moves with the festival clock, not only with events: poll it. */
const LIVE_MS = 5_000

export const useFestival = () => useQuery({ queryKey: keys.festival, queryFn: () => api.get('/api/festival', Festival) })

export const useClock = () =>
  useQuery({ queryKey: keys.clock, queryFn: () => api.get('/api/org/clock', Clock, { as }), refetchInterval: LIVE_MS })

export const useDensity = () =>
  useQuery({
    queryKey: keys.density,
    queryFn: () => api.get('/api/org/density', GetDensityResponse, { as }),
    refetchInterval: LIVE_MS,
  })

export const useFlow = () =>
  useQuery({ queryKey: keys.flow, queryFn: () => api.get('/api/admin/flow', AdminFlowResponse, { as }), refetchInterval: LIVE_MS })

export const useOverview = () =>
  useQuery({
    queryKey: keys.overview,
    queryFn: () => api.get('/api/admin/overview', AdminOverviewResponse, { as }),
    refetchInterval: LIVE_MS,
  })

/** The fans' road in totals (before, live, after), with the live feed. */
export const useOrgJourney = () =>
  useQuery({ queryKey: keys.journey, queryFn: () => api.get('/api/org/journey', OrgJourney, { as }), refetchInterval: LIVE_MS })

export const useFraudFlags = () =>
  useQuery({ queryKey: keys.fraud, queryFn: () => api.get('/api/admin/fraud', FraudFlagsResponse, { as }), refetchInterval: LIVE_MS })

/** A write that refreshes `refresh` once it succeeds. */
function useWrite<I, R>(write: (input: I) => Promise<R>, refresh: readonly (readonly string[])[]) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: write,
    onSuccess: () => Promise.all(refresh.map((queryKey) => queryClient.invalidateQueries({ queryKey }))),
  })
}

export const useSetClock = () =>
  useWrite((body: SetClockRequest) => api.post('/api/org/clock', body, SetClockResponse, { as }), [keys.clock, keys.density, keys.journey])

/** Every phone lights up together, a few seconds from now. */
export const useLaunchMoment = () => useWrite((body: MomentRequest) => api.post('/api/org/moment', body, MomentView, { as }), [keys.journey])

/** Demo only: simulated fans, marked as such everywhere. */
export const useSimulateCrowd = () => useWrite((_: void) => api.post('/api/org/crowd', undefined, CrowdResponse, { as }), [keys.journey])

export const useMoveSet = () =>
  useWrite(
    ({ concertId, start, end }: { concertId: string; start: string; end: string }) =>
      api.patch(`/api/org/sets/${encodeURIComponent(concertId)}`, { start, end }, PatchConcertResponse, { as }),
    [keys.festival, keys.density],
  )

export const usePatchZone = () =>
  useWrite(
    ({ zoneId, ...body }: { zoneId: string } & PatchZoneRequest) =>
      api.patch(`/api/admin/zones/${encodeURIComponent(zoneId)}`, body, PatchZoneResponse, { as }),
    [keys.density, keys.flow],
  )

/** Several zones' simulated density at once (`null` returns a zone to the schedule's own simulation). */
export const usePatchZones = () =>
  useWrite(
    async (rhoByZone: Record<string, number | null>) => {
      for (const [zoneId, rho] of Object.entries(rhoByZone)) {
        await api.patch(`/api/admin/zones/${encodeURIComponent(zoneId)}`, { densityOverride: rho } satisfies PatchZoneRequest, PatchZoneResponse, { as })
      }
    },
    [keys.density, keys.flow],
  )

export const usePatchQuest = () =>
  useWrite(
    ({ questId, maxPeople }: { questId: string; maxPeople: number | null }) =>
      api.patch(`/api/admin/quests/${encodeURIComponent(questId)}`, { maxPeople }, PatchQuestResponse, { as }),
    [keys.flow],
  )

export const useDecideFraud = () =>
  useWrite(
    ({ flagId, ...body }: { flagId: string } & FraudDecideRequest) =>
      api.post(`/api/admin/fraud/${encodeURIComponent(flagId)}/decide`, body, FraudFlagView, { as }),
    [keys.fraud, keys.overview],
  )

export const useCampaign = () =>
  useWrite(
    ({ questId, active }: { questId: string; active: boolean }) =>
      api.post(`/api/admin/quests/${encodeURIComponent(questId)}/campaign`, { active }, CampaignResponse, { as }),
    [keys.flow, keys.overview],
  )

/** The festival's recap from fans' moments (#75). Re-read now and then: new approvals, and the title card once generated. */
export const useFestivalFanRecap = () =>
  useQuery({ queryKey: keys.fanRecap, queryFn: () => api.get('/api/org/fan-recap', FanRecap, { as }), refetchInterval: 10_000 })
/** UGC moments waiting for review first (F18). */
export const useUgcQueue = () =>
  useQuery({ queryKey: keys.ugc, queryFn: () => api.get('/api/org/ugc', z.array(UgcSubmission), { as }), refetchInterval: LIVE_MS })

export const useModerateUgc = () =>
  useWrite(
    ({ submissionId, ...body }: { submissionId: string } & UgcModerateRequest) =>
      api.post(`/api/org/ugc/${encodeURIComponent(submissionId)}/moderate`, body, z.object({ submissionId: z.string(), status: UgcStatus }), { as }),
    [keys.ugc, keys.overview, keys.fanRecap],
  )
