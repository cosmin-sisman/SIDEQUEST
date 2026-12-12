// One in-browser channel for live messages. The SSE stream (http mode) and the mock
// handlers (mock mode) publish here; useLiveUpdates listens. A BroadcastChannel carries
// each message to the other tabs of the same browser, so a console tab can change what
// a phone tab shows.

export interface LiveMessage {
  /** The event type, such as `checkin_recorded`. */
  type: string
  /** Query keys to refresh. Without it, every active query refreshes. */
  keys?: readonly (readonly unknown[])[]
}

type Listener = (message: LiveMessage) => void

const listeners = new Set<Listener>()
const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('sidequest-live')

channel?.addEventListener('message', (event: MessageEvent<LiveMessage>) => {
  for (const listener of listeners) listener(event.data)
})

/** Deliver to this tab, and to the other tabs unless `localOnly`. */
export function publish(message: LiveMessage, { localOnly = false } = {}): void {
  for (const listener of listeners) listener(message)
  if (!localOnly) channel?.postMessage(message)
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
