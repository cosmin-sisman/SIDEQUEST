// Messages to fans, from both sides: the festival sends and answers, a brand or an artist asks.
import {
  BroadcastBoard,
  BroadcastReach,
  PartnerBroadcasts,
  type AskBroadcastRequest,
  type BroadcastAudience,
  type BroadcastDraft,
  type DecideBroadcastRequest,
  type Festival,
  type SendBroadcastRequest,
} from '@sidequest/contracts'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { z } from 'zod'
import { api } from '@/api/client'
import { messagesCopy as copy } from '@/copy/notify'
import { useStaffWrite } from './access'

const LIVE_MS = 5_000
const as = 'organizer' as const
const org = (id = '', rest = '') => `/api/org/broadcasts${id && `/${encodeURIComponent(id)}`}${rest}`

export const useBoard = (enabled = true) => useQuery({ queryKey: ['org', 'broadcasts'], queryFn: () => api.get(org(), BroadcastBoard, { as }), refetchInterval: LIVE_MS, enabled })
/** Who would get it now; the numbers stay on screen while the next ones load. */
export const useReach = ({ kind, audience, push }: Pick<BroadcastDraft, 'kind' | 'audience' | 'push'>) =>
  useQuery({ queryKey: ['org', 'broadcasts', 'reach', kind, audience, push], queryFn: () => api.post(org('reach'), { kind, audience, push }, BroadcastReach, { as }), placeholderData: keepPreviousData })
export const useSend = () => useStaffWrite((body: SendBroadcastRequest) => api.post(org(), body, z.object({ broadcastId: z.string() }), { as }))
export const useDecide = () => useStaffWrite(({ id, ...body }: DecideBroadcastRequest & { id: string }) => api.post(org(id, '/decide'), body, z.null(), { as }))
export const useStop = () => useStaffWrite((id: string) => api.post(org(id, '/stop'), undefined, z.null(), { as }))

export type Partner = { kind: 'brand' | 'artist'; id: string }
const partnerPath = ({ kind, id }: Partner) => `/api/${kind}s/${encodeURIComponent(id)}/broadcasts`
export const useAsked = (partner: Partner) =>
  useQuery({ queryKey: [partner.kind, partner.id, 'broadcasts'], queryFn: () => api.get(partnerPath(partner), PartnerBroadcasts, { as: partner.kind }), refetchInterval: LIVE_MS })
export const useAsk = (partner: Partner) => useStaffWrite((body: AskBroadcastRequest) => api.post(partnerPath(partner), body, z.null(), { as: partner.kind }))

/** "Fans of Ostra", "People in Main Stage now". */
export function audienceName(festival: Festival, audience: BroadcastAudience): string {
  if (audience.kind === 'all') return copy.everyone
  const list = audience.kind === 'zone' ? festival.zones : festival.artists
  const name = list.find((x) => x.id === audience.id)?.name ?? audience.id
  return audience.kind === 'zone' ? copy.inZone(name) : copy.fansOf(name)
}
/** An audience as the value of a select, and back. */
export const audienceKey = (a: BroadcastAudience) => ('id' in a ? `${a.kind}:${a.id}` : a.kind)
export function audienceOf(key: string): BroadcastAudience {
  const [kind, id] = key.split(':') as [BroadcastAudience['kind'], string]
  return kind === 'all' ? { kind } : { kind, id }
}
