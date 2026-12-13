// Accounts and roles on the staff screens: who is signed in, what their role opens, and the writes
// of the platform and the team. Hiding a button is only courtesy: the server refuses the call.
import {
  AcceptInvitationResponse,
  AccessMe,
  Account,
  AuditRow,
  DemoPerson,
  FestivalAdmin,
  Invitation,
  InvitationPreview,
  InviteResponse,
  PlatformOverview,
  PlatformSettings,
  RoleView,
  SupportVisit,
  type CreateFestivalRequest,
  type InviteRequest,
  type PatchAccountRequest,
  type PatchFestivalRequest,
  type PatchSettingsRequest,
  type Permission,
  type RoleId,
  type SetPermissionRequest,
  type SetUpAccountRequest,
  type StartSupportRequest,
} from '@sidequest/contracts'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useSyncExternalStore } from 'react'
import { z } from 'zod'
import { api } from '@/api/client'
import { endSession } from '@/signin/data'
import { clearAccount, clearStaffKey, getAccount, onAccountChange, setAccount } from '@/session'

const as = 'organizer' as const
const LIVE_MS = 5_000

/** The signed-in account; `null` in a tab that only holds a role key (it acts as the owner, spec §5). */
export function useAccess() {
  const token = useSyncExternalStore(onAccountChange, getAccount)
  return useQuery({
    queryKey: ['access', 'me', token],
    queryFn: () => (token ? api.get('/api/auth/me', AccessMe, { as }) : null),
    refetchInterval: token ? LIVE_MS : false,
    retry: false,
  })
}

/** What the signed-in role opens. Without an account everything the key reaches is open; the detailed reports need an account. */
export function useCan(): (permission: Permission) => boolean {
  const { data } = useAccess()
  return (permission) => (data === undefined ? false : data === null ? !permission.startsWith('report_') : data.permissions.includes(permission))
}

/** The screen a role starts on. */
export function homeOf({ level, account, support, permissions }: AccessMe): string {
  const scope = account.membership.scopeIds[0]
  if (level === 'brand') return `/brand/${scope}`
  if (level === 'artist') return `/artist/${scope}`
  if (level === 'station') return `/station/${scope}`
  if (level === 'platform' && !support) return '/platform'
  if (permissions.includes('crowd.view') && permissions.includes('stats.view')) return '/control'
  if (permissions.includes('moderation.view')) return '/moderation'
  return level === 'festival' ? '/festival' : '/platform'
}

/** Signs this tab in (a demo person, or an accepted invitation) or out. */
export function useSession() {
  const queryClient = useQueryClient()
  return {
    async signIn(token: string): Promise<AccessMe> {
      const before = getAccount()
      setAccount(token)
      queryClient.clear()
      try {
        return await api.get('/api/auth/me', AccessMe, { as })
      } catch (error) {
        if (before) setAccount(before)
        else clearAccount()
        throw error
      }
    },
    async signOut() {
      const token = getAccount()
      if (token) await endSession(token).catch(() => undefined)
      clearAccount()
      for (const role of ['organizer', 'brand', 'artist', 'station'] as const) clearStaffKey(role)
      queryClient.clear()
    },
  }
}

export const useDemoAccounts = () => useQuery({ queryKey: ['demo', 'accounts'], queryFn: () => api.get('/api/demo/accounts', z.array(DemoPerson)) })

/** A write that refreshes every read: a role or a module changes what any screen shows. */
export function useStaffWrite<I, R>(write: (input: I) => Promise<R>) {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: write, onSuccess: () => queryClient.invalidateQueries() })
}
const path = encodeURIComponent

// ─── Team and invitations ────────────────────────────────────────────────────

const Team = z.object({ accounts: z.array(Account), invitations: z.array(Invitation) })
export const useTeam = () => useQuery({ queryKey: ['team'], queryFn: () => api.get('/api/team', Team, { as }), refetchInterval: LIVE_MS })
export const useInvite = () => useStaffWrite((body: InviteRequest) => api.post('/api/team/invitations', body, InviteResponse, { as }))
export const useRevoke = () => useStaffWrite((id: string) => api.post(`/api/team/invitations/${path(id)}/revoke`, undefined, z.null(), { as }))
export const usePatchAccount = () =>
  useStaffWrite(({ id, ...body }: { id: string } & PatchAccountRequest) => api.patch(`/api/team/accounts/${path(id)}`, body, Account, { as }))
export const useInvitation = (token: string) =>
  useQuery({ queryKey: ['invitation', token], queryFn: () => api.post('/api/auth/invitation', { token }, InvitationPreview), retry: false, staleTime: Infinity })
export const useAccept = () => useMutation({ mutationFn: (body: SetUpAccountRequest) => api.post('/api/auth/accept', body, AcceptInvitationResponse) })

// ─── The platform ────────────────────────────────────────────────────────────

export const usePlatformOverview = (enabled: boolean) =>
  useQuery({ queryKey: ['platform', 'overview'], queryFn: () => api.get('/api/platform/overview', PlatformOverview, { as }), refetchInterval: LIVE_MS, enabled })
export const useFestivals = () => useQuery({ queryKey: ['platform', 'festivals'], queryFn: () => api.get('/api/platform/festivals', z.array(FestivalAdmin), { as }) })
export const useCreateFestival = () => useStaffWrite((body: CreateFestivalRequest) => api.post('/api/platform/festivals', body, FestivalAdmin, { as }))
export const usePatchFestival = () =>
  useStaffWrite(({ id, ...body }: { id: string } & PatchFestivalRequest) => api.patch(`/api/platform/festivals/${path(id)}`, body, FestivalAdmin, { as }))
export const useRoles = () => useQuery({ queryKey: ['platform', 'roles'], queryFn: () => api.get('/api/platform/roles', z.array(RoleView), { as }) })
export const useSetPermission = () =>
  useStaffWrite(({ role, ...body }: { role: RoleId } & SetPermissionRequest) => api.patch(`/api/platform/roles/${role}`, body, z.null(), { as }))
export const usePlatformSettings = () => useQuery({ queryKey: ['platform', 'settings'], queryFn: () => api.get('/api/platform/settings', PlatformSettings, { as }) })
export const usePatchSettings = () => useStaffWrite((body: PatchSettingsRequest) => api.patch('/api/platform/settings', body, PlatformSettings, { as }))
export const useAudit = () => useQuery({ queryKey: ['audit'], queryFn: () => api.get('/api/audit', z.array(AuditRow), { as }), refetchInterval: LIVE_MS })
export const useStartSupport = () => useStaffWrite((body: StartSupportRequest) => api.post('/api/platform/support', body, SupportVisit, { as }))
export const useEndSupport = () => useStaffWrite((_: void) => api.post('/api/platform/support/end', undefined, z.null(), { as }))
