// The fan screens' reads and writes: one query key and one schema per route.
import {
  CancelQuestResponse,
  CheckinResult,
  ClaimRewardResponse,
  CopilotIntent,
  GetFestivalResponse,
  GetQuestsResponse,
  GetRewardsResponse,
  Id,
  InviteActionResponse,
  MeResponse,
  NightRecap,
  PublicBrandPages,
  PublicSettings,
  nowQueryOf,
  NowResponse,
  PutScheduleResponse,
  PutZoneResponse,
  QuestPhase,
  StartQuestResponse,
  UgcStatus,
  UgcSubmission,
  type UgcSubmitRequest,
  type Festival,
  type FestivalModule,
} from '@sidequest/contracts'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import { api } from '@/api/client'

export const MyScheduleResponse = z.object({ concertIds: z.array(Id), zoneId: Id.nullable() })
export const SetScheduleResponse = PutScheduleResponse.extend({ completed: CheckinResult.nullable() })
export const ChainsResponse = z.array(
  z.object({
    chainId: Id,
    name: z.string(),
    phase: QuestPhase,
    rewardId: Id,
    rewardName: z.string().nullable(),
    done: z.number().int(),
    total: z.number().int(),
  }),
)

export const keys = {
  festival: ['festival'] as const,
  me: ['me'] as const,
  now: ['now'] as const,
  quests: ['quests'] as const,
  schedule: ['me', 'schedule'] as const,
  chains: ['me', 'chains'] as const,
  rewards: ['rewards'] as const,
  recap: ['me', 'recap'] as const,
}

export const useFestival = () =>
  useQuery({ queryKey: keys.festival, queryFn: () => api.get('/api/festival', GetFestivalResponse) })
export const useMe = () => useQuery({ queryKey: keys.me, queryFn: () => api.get('/api/me', MeResponse) })
/** What the festival turned on, and how sure the photo AI must be. */
export const useSettings = () => useQuery({ queryKey: ['settings'], queryFn: () => api.get('/api/settings', PublicSettings) })
/** A module is on until the server says otherwise; the server refuses its calls either way. */
export const useModule = (module: FestivalModule) => useSettings().data?.modules[module] ?? true
/** What a brand says about itself, once the festival approved it. */
export const useBrandPage = (brandId: string | null | undefined) => {
  const pages = useQuery({ queryKey: ['brand-pages'], queryFn: () => api.get('/api/brand-pages', PublicBrandPages) })
  return pages.data?.find((p) => p.brandId === brandId)
}
/** Now, planned around the copilot's intent when there is one (§11.1). */
export const useNow = (intent: CopilotIntent | null = null) => {
  const query = nowQueryOf(intent)
  // The previous plan stays on screen while the new one loads, so the screen (and the copilot's field) does not blink.
  return useQuery({ queryKey: [...keys.now, query], queryFn: () => api.get(`/api/now${query}`, NowResponse), placeholderData: keepPreviousData })
}
/** The fan's sentence as an intent: a model in the API, the keyword reading in mock mode. Writes nothing. */
export const useCopilotRead = () =>
  useMutation({ mutationFn: (text: string) => api.post('/api/copilot', { text }, CopilotIntent) })
export const useQuests = () => useQuery({ queryKey: keys.quests, queryFn: () => api.get('/api/quests', GetQuestsResponse) })
export const useMySchedule = () =>
  useQuery({ queryKey: keys.schedule, queryFn: () => api.get('/api/me/schedule', MyScheduleResponse) })
export const useChains = () => useQuery({ queryKey: keys.chains, queryFn: () => api.get('/api/me/chains', ChainsResponse) })
export const useRewards = () =>
  useQuery({ queryKey: keys.rewards, queryFn: () => api.get('/api/rewards', GetRewardsResponse), retry: false })
export const useRecap = () => useQuery({ queryKey: keys.recap, queryFn: () => api.get('/api/me/recap', NightRecap) })

/** A write that refreshes every fan screen afterwards (a write can move points, Now and chains). */
function useWrite<I, R>(write: (input: I) => Promise<R>) {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: write, onSettled: () => queryClient.invalidateQueries() })
}

export const useSetZone = () => useWrite((zoneId: string) => api.put('/api/me/zone', { zoneId, source: 'manual' }, PutZoneResponse))
export const useSetSchedule = () =>
  useWrite((concertIds: string[]) => api.put('/api/me/schedule', { concertIds }, SetScheduleResponse))
export const useStartQuest = () =>
  useWrite((questId: string) => api.post(`/api/quests/${encodeURIComponent(questId)}/start`, undefined, StartQuestResponse))
export const useCancelQuest = () =>
  useWrite((questId: string) => api.post(`/api/quests/${encodeURIComponent(questId)}/cancel`, undefined, CancelQuestResponse))
export const useCompleteQuest = () =>
  useWrite((questId: string) => api.post(`/api/quests/${encodeURIComponent(questId)}/complete`, undefined, CheckinResult))
export const useAnswerInvite = () =>
  useWrite(({ waveId, action }: { waveId: string; action: 'open' | 'dismiss' }) =>
    api.post(`/api/invites/${encodeURIComponent(waveId)}`, { action }, InviteActionResponse),
  )
export const useDismissNotice = () =>
  useWrite((concertId: string) =>
    api.post(`/api/me/notices/${encodeURIComponent(concertId)}/dismiss`, undefined, z.object({ concertId: Id })),
  )
export const useCheckinCode =() => useWrite((code: string) => api.post('/api/checkins', { code }, CheckinResult))
export const useClaimReward = () =>
  useWrite((rewardId: string) => api.post(`/api/rewards/${encodeURIComponent(rewardId)}/claim`, undefined, ClaimRewardResponse))

/** The fan's UGC moments (F18), newest first. */
export const useMyUgc = () => useQuery({ queryKey: ['me', 'ugc'], queryFn: () => api.get('/api/me/ugc', z.array(UgcSubmission)) })
/** Sends a stored file (`uploadMedia`) for a UGC quest, with the fan's consent. */
export const useSubmitUgc = () =>
  useWrite(({ questId, ...body }: UgcSubmitRequest & { questId: string }) =>
    api.post(`/api/quests/${encodeURIComponent(questId)}/ugc`, body, UgcSubmission),
  )
/** Takes a moment back: it leaves the artist and festival recaps. */
export const useWithdrawUgc = () =>
  useWrite((submissionId: string) =>
    api.post(`/api/me/ugc/${encodeURIComponent(submissionId)}/withdraw`, undefined, z.object({ submissionId: Id, status: UgcStatus })),
  )

/** Names and places from the festival content, for the screens' labels. */
export function lookups(festival: Festival | undefined) {
  const byId = <T extends { id: string }>(list: T[] | undefined) => new Map((list ?? []).map((x) => [x.id, x]))
  const zones = byId(festival?.zones)
  const brands = byId(festival?.brands)
  const stations = byId(festival?.stations)
  const quests = byId(festival?.quests)
  return {
    zoneName: (id: string | null | undefined) => (id ? (zones.get(id)?.name ?? id) : null),
    brandName: (id: string | null | undefined) => (id ? (brands.get(id)?.name ?? null) : null),
    stationName: (id: string | null | undefined) => (id ? (stations.get(id)?.name ?? null) : null),
    quest: (id: string) => quests.get(id),
    timeZone: festival?.timezone ?? 'Europe/Bucharest',
  }
}

/** "22:00" in the festival's time zone. */
export function clock(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone }).format(
    Date.parse(iso),
  )
}

/** Whole minutes from `fromIso` to `toIso`, never below 0. */
export const minutesBetween = (fromIso: string, toIso: string) =>
  Math.max(0, Math.round((Date.parse(toIso) - Date.parse(fromIso)) / 60_000))

/** Slack under this many minutes shows in the warning tone: the fan barely makes the next concert. */
export const TIGHT_SLACK_MIN = 5

/** A quest tile colour, stable per quest. */
export const tileColor = (id: string): 'violet' | 'coral' | 'sky' =>
  (['violet', 'coral', 'sky'] as const)[[...id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % 3]!
