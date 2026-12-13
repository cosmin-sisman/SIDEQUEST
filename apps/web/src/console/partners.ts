// A brand and the festival, from both sides: the brand's asks, the festival's answers.
import {
  Boost,
  BrandAdmin,
  BrandPolicy,
  CampaignProposalsResponse,
  PartnerRow,
  type BrandPage,
  type CampaignDraft,
  type DecideRequest,
  type PatchBrandPolicyRequest,
  type RequestBoostRequest,
} from '@sidequest/contracts'
import { useQuery } from '@tanstack/react-query'
import { z } from 'zod'
import { api } from '@/api/client'
import type { StaffRole } from '@/session'
import { useStaffWrite } from './access'

const LIVE_MS = 5_000
const path = (brandId: string, rest: string) => `/api/brands/${encodeURIComponent(brandId)}/${rest}`
const org = (brandId: string, rest = '') => `/api/org/brands/${encodeURIComponent(brandId)}${rest}`

export const useBrandAdmin = (brandId: string, as: StaffRole) =>
  useQuery({ queryKey: ['brand', brandId, 'admin', as], queryFn: () => api.get(path(brandId, 'admin'), BrandAdmin, { as }), refetchInterval: LIVE_MS })

export const askQuest = (brandId: string, draft: CampaignDraft) => api.post(path(brandId, 'quest-requests'), draft, CampaignProposalsResponse, { as: 'brand' })
export const useAskBoost = (brandId: string) => useStaffWrite((body: RequestBoostRequest) => api.post(path(brandId, 'boosts'), body, Boost, { as: 'brand' }))
export const useSendPage = (brandId: string) => useStaffWrite((body: BrandPage) => api.post(path(brandId, 'page'), body, z.null(), { as: 'brand' }))
export const useSendMessage = (brandId: string, as: StaffRole) => useStaffWrite((text: string) => api.post(path(brandId, 'messages'), { text }, z.null(), { as }))

export const usePartners = () =>
  useQuery({ queryKey: ['org', 'brands'], queryFn: () => api.get('/api/org/brands', z.array(PartnerRow), { as: 'organizer' }), refetchInterval: LIVE_MS })
export const useSetPolicy = (brandId: string) => useStaffWrite((body: PatchBrandPolicyRequest) => api.patch(org(brandId), body, BrandPolicy, { as: 'organizer' }))
export const useDecidePage = (brandId: string) => useStaffWrite((body: DecideRequest) => api.post(org(brandId, '/page/decide'), body, z.null(), { as: 'organizer' }))
export const useDecideBoost = () =>
  useStaffWrite(({ id, ...body }: DecideRequest & { id: string }) => api.post(`/api/org/boosts/${encodeURIComponent(id)}/decide`, body, Boost, { as: 'organizer' }))
