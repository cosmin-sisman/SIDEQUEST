// Signing in, from both sides: the calls, and what a screen does once the server says yes.
import {
  FanAccount,
  JoinResponse,
  SendCodeResponse,
  SignInOptions,
  SocialSignInResponse,
  StaffSignedIn,
  type CodePurpose,
  type EnterCodeRequest,
  type OpenRegisterRequest,
  type OpenSaveRequest,
  type PasswordSignInRequest,
  type RegisterFanRequest,
  type SaveFanRequest,
  type SocialSignInRequest,
  type StaffRegisterRequest,
} from '@sidequest/contracts'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'
import { useSyncExternalStore } from 'react'
import { z } from 'zod'
import { api } from '@/api/client'
import { demoMails, onMail } from '@/api/mock/mailbox'
import { clearFan, getFan, setFan } from '@/session'

export const useSignInOptions = () => useQuery({ queryKey: ['auth', 'options'], queryFn: () => api.get('/api/auth/options', SignInOptions), staleTime: Infinity })
export const useDemoMails = () => useSyncExternalStore(onMail, demoMails)

export const useSendCode = () => useMutation({ mutationFn: (body: { email: string; purpose: CodePurpose }) => api.post('/api/auth/code', body, SendCodeResponse) })
export const useRegister = () => useMutation({ mutationFn: (body: RegisterFanRequest) => api.post('/api/auth/fan/register', body, JoinResponse) })
export const useOpenRegister = () => useMutation({ mutationFn: (body: OpenRegisterRequest) => api.post('/api/auth/fan/register-open', body, JoinResponse) })
export const useFanCode = () => useMutation({ mutationFn: (body: EnterCodeRequest) => api.post('/api/auth/fan/code', body, JoinResponse) })
export const useFanPassword = () => useMutation({ mutationFn: (body: PasswordSignInRequest) => api.post('/api/auth/fan/password', body, JoinResponse) })
export const useFanSocial = () => useMutation({ mutationFn: (body: SocialSignInRequest) => api.post('/api/auth/fan/social', body, SocialSignInResponse) })
export const useStaffCode = () => useMutation({ mutationFn: (body: EnterCodeRequest) => api.post('/api/auth/staff/code', body, StaffSignedIn) })
export const useStaffPassword = () => useMutation({ mutationFn: (body: PasswordSignInRequest) => api.post('/api/auth/staff/password', body, StaffSignedIn) })
export const useStaffRegister = () => useMutation({ mutationFn: (body: StaffRegisterRequest) => api.post('/api/auth/staff/register', body, StaffSignedIn) })

const ACCOUNT = ['me', 'account'] as const
export const useFanAccount = () => useQuery({ queryKey: ACCOUNT, queryFn: () => api.get('/api/me/account', FanAccount) })
export function useSaveAccount() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (body: SaveFanRequest | OpenSaveRequest) => api.post('code' in body ? '/api/me/account' : '/api/me/account/open', body, FanAccount), onSuccess: (saved) => queryClient.setQueryData(ACCOUNT, saved) })
}

/** Opens the app as this fan. */
export function useEnterFan(next: string | undefined) {
  const router = useRouter()
  const queryClient = useQueryClient()
  return ({ fan, token }: JoinResponse) => {
    queryClient.clear()
    setFan({ id: fan.id, nickname: fan.nickname, token })
    router.history.replace(next ?? '/now')
  }
}

export const endSession = (token: string) => api.post('/api/auth/sign-out', { token }, z.null())

export function useFanSignOut() {
  const router = useRouter()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async () => {
      const fan = getFan()
      if (fan) await endSession(fan.token)
    },
    onSuccess: () => {
      clearFan()
      queryClient.clear()
      router.history.replace('/login')
    },
  })
}

/** Only a path inside the app, such as `/c/<token>` from the QR landing. */
export const nextOf = (search: Record<string, unknown>): { next?: string } =>
  typeof search.next === 'string' && search.next.startsWith('/') && !search.next.startsWith('//') ? { next: search.next } : {}
