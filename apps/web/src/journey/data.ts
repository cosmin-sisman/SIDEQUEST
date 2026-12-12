// The fan's road: one read for every journey screen, and its writes.
import { JourneyStep, JourneyView, PublicMoment, type MoodWord } from '@sidequest/contracts'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api, ApiError } from '@/api/client'
import { errorText } from '@/copy/fan'
import { journey as copy } from '@/copy/journey'

export const useJourney = () =>
  useQuery({
    queryKey: ['me', 'journey'],
    queryFn: () => api.get('/api/me/journey', JourneyView),
    // The bus refreshes on every event; the clock's own steps (a new day, the end) come from this.
    refetchInterval: 5_000,
  })

/** Public totals, for the big screen and the "simulated" note. */
export const usePublicMoment = () =>
  useQuery({ queryKey: ['moment'], queryFn: () => api.get('/api/moment', PublicMoment), refetchInterval: 2_000 })

function useStep<I>(path: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: I) => api.post(path, body ?? undefined, JourneyStep),
    onSettled: () => queryClient.invalidateQueries(),
  })
}

export const useRateBlind = () => useStep<{ artistId: string; liked: boolean }>('/api/me/blind')
export const useCreateCrew = () => useStep<{ name: string }>('/api/me/crew')
export const useJoinCrew = () => useStep<{ code: string }>('/api/me/crew/join')
export const useWantMate = () => useStep<void>('/api/me/mate')
export const useMeetMate = () => useStep<{ code: string }>('/api/me/mate/meet')
export const useKeepMate = () => useStep<void>('/api/me/mate/keep')
export const useJoinMoment = () => useStep<void>('/api/me/moment')
export const useShareMood = () => useStep<{ words: MoodWord[] }>('/api/me/mood')
export const usePickChapter = () => useStep<{ chapterId: string }>('/api/me/chapter')

export function stepError(error: Error | null): string | null {
  if (!error) return null
  const code = error instanceof ApiError ? error.code : undefined
  return (code && copy.people.errors[code]) || errorText(code)
}
