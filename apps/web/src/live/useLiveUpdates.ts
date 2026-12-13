// Keeps the screens fresh: every live message invalidates the queries it names, or every
// active query when it names none. In http mode the messages come from the SSE stream at
// /api/events; in mock mode from the mock handlers, in this tab and the others. In http
// mode a silent stream falls back to polling (quietPoll).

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

  useEffect(() => {
    if (apiMode !== 'http') return undefined
    // A stream that stays silent (a proxy that buffers it, such as a Cloudflare quick tunnel,
    // or one that never opened) must not freeze the screens: poll until a message arrives.
    const poll = quietPoll({ quietMs: QUIET_MS, everyMs: POLL_MS, onPoll: () => void (document.hidden || queryClient.invalidateQueries()) })
    const unsubscribe = subscribe(poll.heard)
    const close = openStream()
    return () => {
      unsubscribe()
      close()
      poll.stop()
    }
  }, [queryClient])
}

const QUIET_MS = 10_000
const POLL_MS = 5_000

/**
 * Calls `onPoll` every `everyMs` once `quietMs` pass with no `heard()`; each `heard()` stops
 * the polling and starts the quiet window again. The window starts when it is created.
 */
export function quietPoll({ quietMs, everyMs, onPoll }: { quietMs: number; everyMs: number; onPoll: () => void }) {
  let quiet: ReturnType<typeof setTimeout> | undefined
  let polling: ReturnType<typeof setInterval> | undefined
  const stop = () => {
    clearTimeout(quiet)
    clearInterval(polling)
  }
  const heard = () => {
    stop()
    quiet = setTimeout(() => {
      onPoll()
      polling = setInterval(onPoll, everyMs)
    }, quietMs)
  }
  heard()
  return { heard, stop }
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
