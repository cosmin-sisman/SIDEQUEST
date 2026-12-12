// The fan's notifications: the list, what is unread, and what the fan turned off.
import { Inbox, NotificationPrefs, type InboxItem } from '@sidequest/contracts'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { z } from 'zod'
import { api } from '@/api/client'
import { pathOf, phoneState, turnOnPhone } from './phone'

const KEY = ['me', 'notifications']
const base = '/api/me/notifications'

// "Starts in 15 min" comes with time, not with an event, so the list is read again now and then.
export const useInbox = () => useQuery({ queryKey: KEY, queryFn: () => api.get(base, Inbox), refetchInterval: 10_000 })

function useInboxWrite<I, R>(write: (input: I) => Promise<R>) {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: write, onSettled: () => queryClient.invalidateQueries({ queryKey: KEY }) })
}
export const useMarkRead = () => useInboxWrite((_: void) => api.post(`${base}/read`, undefined, z.null()))
export const useSetPrefs = () => useInboxWrite((prefs: NotificationPrefs) => api.put(base, prefs, NotificationPrefs))

/** Opens where a notification leads, and counts it. */
export function useOpenItem() {
  const navigate = useNavigate()
  const open = useInboxWrite((id: string) => api.post(`${base}/${encodeURIComponent(id)}/open`, undefined, z.null()))
  return (item: InboxItem) => {
    open.mutate(item.id)
    void navigate({ to: pathOf(item.link) })
  }
}

/** Phone notifications: on only when both the fan and the phone said yes. */
export function usePhone() {
  const prefs = useInbox().data?.prefs
  const set = useSetPrefs()
  const [state, setState] = useState(phoneState)
  return {
    state,
    ready: prefs !== undefined,
    on: state === 'on' && prefs?.push === true,
    async turnOn() {
      const next = await turnOnPhone()
      setState(next)
      if (prefs && next === 'on') set.mutate({ ...prefs, push: true })
    },
    turnOff: () => prefs && set.mutate({ ...prefs, push: false }),
  }
}
