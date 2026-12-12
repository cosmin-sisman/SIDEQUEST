// Keeps the screens fresh: every live message invalidates the queries it names, or every
// active query when it names none. In http mode the messages come from the SSE stream at
// /api/events; in mock mode from the mock handlers, in this tab and the others.

import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { apiMode } from '@/api/client'
import { apiBaseUrl } from '@/api/http'
import { publish, subscribe, type LiveMessage } from './bus'

const RETRY_MS = 5_000

export function useLiveUpdates(): void {
  const queryClient = useQueryClient()

  useEffect(
    () =>
      subscribe((message) => {
        if (!message.keys) return void queryClient.invalidateQueries()
        for (const queryKey of message.keys) void queryClient.invalidateQueries({ queryKey })
      }),
    [queryClient],
  )

  useEffect(() => (apiMode === 'http' ? openStream() : undefined), [])
}

/**
 * Opens /api/events and republishes each message on the bus. Until the stream has opened
 * once, a failure closes it for good: with no server stream yet, the app stays silent.
 * After it has opened, a dropped stream reconnects every few seconds.
 */
function openStream(): () => void {
  let source: EventSource | null = null
  let retry: ReturnType<typeof setTimeout> | undefined
  let everOpened = false
  let stopped = false

  const connect = () => {
    source = new EventSource(`${apiBaseUrl}/api/events`)
    source.onopen = () => {
      everOpened = true
    }
    source.onmessage = (event: MessageEvent<string>) => {
      try {
        const message = JSON.parse(event.data) as LiveMessage
        // Each tab has its own stream, so the message stays in this tab.
        if (typeof message?.type === 'string') publish(message, { localOnly: true })
      } catch {
        // Not a live message (a comment or a keep-alive): nothing to refresh.
      }
    }
    source.onerror = () => {
      source?.close()
      if (everOpened && !stopped) retry = setTimeout(connect, RETRY_MS)
    }
  }

  connect()
  return () => {
    stopped = true
    clearTimeout(retry)
    source?.close()
  }
}
