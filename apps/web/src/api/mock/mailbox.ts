// The demo's email: nothing leaves the browser. Every message lands here, and the screens show it
// where a real inbox would be (`/mail`, and right under the field that waits for the code).
import { SocialProvider, type Mail } from '@sidequest/contracts'
import type { SocialGate } from '@sidequest/domain'

export type DemoMail = Mail & { id: string; at: string }
const KEY = 'sq-mail'
const MAX = 30
const listeners = new Set<() => void>()

let raw: string | null = null
let parsed: DemoMail[] = []
/** Newest first; the same array until something changes. */
export function demoMails(): DemoMail[] {
  const now = localStorage.getItem(KEY)
  if (now !== raw) {
    raw = now
    parsed = now ? (JSON.parse(now) as DemoMail[]) : []
  }
  return parsed
}

export async function deliver(mail: Mail): Promise<void> {
  const next = [{ ...mail, id: crypto.randomUUID(), at: new Date().toISOString() }, ...demoMails()].slice(0, MAX)
  localStorage.setItem(KEY, JSON.stringify(next))
  for (const listener of listeners) listener()
}
export const emptyMailbox = () => localStorage.removeItem(KEY)

export function onMail(listener: () => void): () => void {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

/** The invented people who stand in for Google and Apple accounts. No account of anybody is used. */
export const DEMO_SOCIAL = [
  { name: 'Mara', email: 'mara.social@example.test' },
  { name: 'Andrei', email: 'andrei.social@example.test' },
  { name: 'Ioana', email: 'ioana.social@example.test' },
]
export const demoSocial: SocialGate = {
  providers: SocialProvider.options,
  async identify(_provider, credential) {
    const person = DEMO_SOCIAL.find((p) => p.email === credential)
    return person ? { ...person, subject: person.email } : null
  },
}
