// Notifications on the phone itself, through the service worker (public/sw.js). They show while the
// app is open somewhere, even behind another app; reaching a closed app needs a push server.
import type { InboxItem, InboxLink } from '@sidequest/contracts'
import { inboxCopy } from '@/copy/notify'

type Note = { title: string; body: string; tag: string; url: string }
/** `install`: an iPhone allows it only for an app on the Home Screen. */
export type PhoneState = 'on' | 'ask' | 'blocked' | 'install' | 'none'

const isApple = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1)

export function phoneState(): PhoneState {
  if (!('Notification' in window) || !('serviceWorker' in navigator)) return isApple() ? 'install' : 'none'
  return { granted: 'on', denied: 'blocked', default: 'ask' }[Notification.permission] as PhoneState
}

/** Asks the phone; call it from a tap. */
export async function turnOnPhone(): Promise<PhoneState> {
  if (phoneState() === 'ask') await Notification.requestPermission()
  if (phoneState() === 'on') await navigator.serviceWorker.register('/sw.js')
  return phoneState()
}

async function post(message: { later?: number; note: Note }) {
  await navigator.serviceWorker.register('/sw.js')
  const { active } = await navigator.serviceWorker.ready
  active?.postMessage(message)
}

export const pathOf = (link: InboxLink) => (link.to === 'quest' ? `/quests/${encodeURIComponent(link.id)}` : `/${link.to}`)

export const showOnPhone = ({ id, title, body, link }: InboxItem) => post({ note: { title, body, tag: id, url: pathOf(link) } })
export const testOnPhone = () => post({ later: 5_000, note: { title: inboxCopy.phone.testTitle, body: inboxCopy.phone.testBody, tag: 'test', url: '/notifications' } })
