// The demo stage's hands (mock mode only): it starts the festival again, signs in its two fans and
// moves everyone from act to act. It calls the same domain functions the screens call.
import { aurora } from '@sidequest/content'
import type { Actor, JourneyPhase } from '@sidequest/contracts'
import { mockApp } from '@/api/mock/host'
import { FRAME_PREFIX, setFan, setStaffKey } from '@/session'
import { actTime } from './acts'

const BOOT_KEY = 'sq-demo-boot'
const READY_KEY = 'sq-demo-ready'
const organizer: Actor = { kind: 'organizer' }

/** Mara as in the runbook; Andrei shares hip-hop with Mara, so the two can be matched. */
export const PHONES = [
  { frame: `${FRAME_PREFIX}mara`, nickname: 'Mara', genres: ['hiphop', 'house'], artistIds: ['nova-kairo'], zoneId: 'E' },
  { frame: `${FRAME_PREFIX}andrei`, nickname: 'Andrei', genres: ['hiphop', 'techno'], artistIds: ['nova-kairo'], zoneId: 'D' },
] as const

/** Asks for a clean festival: the page reloads with an empty log, then `bootStage` sets it up. */
export function restartStage(): void {
  sessionStorage.setItem(BOOT_KEY, '1')
  sessionStorage.removeItem(READY_KEY)
  localStorage.removeItem('sq-log')
  window.location.reload()
}

export const stageReady = () => sessionStorage.getItem(READY_KEY) !== null && localStorage.getItem('sq-log') !== null
export const stageBooting = () => sessionStorage.getItem(BOOT_KEY) !== null

let booting: Promise<void> | null = null

/** Once per reload, however often React mounts the page. */
export function bootStage(): Promise<void> {
  booting ??= (async () => {
    const app = mockApp()
    await app.org.setClock(organizer, { festivalTime: actTime(aurora, 'before'), speed: 0 })
    for (const { frame, nickname, genres, artistIds, zoneId } of PHONES) {
      const { fan, token } = await app.session.join({ kind: 'system' }, { nickname, genres: [...genres], artistIds: [...artistIds], isAdult: true })
      await app.fan.setZone({ kind: 'fan', id: fan.id }, { zoneId, source: 'manual' })
      setFan({ id: fan.id, nickname, token }, frame)
    }
    await app.journey.simulateCrowd(organizer, undefined)
    // Mock mode accepts any organizer key; an artist's or a brand's key is its id.
    setStaffKey('organizer', 'demo')
    setStaffKey('artist', 'ostra')
    setStaffKey('brand', 'pulse')
    sessionStorage.setItem(READY_KEY, '1')
    sessionStorage.removeItem(BOOT_KEY)
  })()
  return booting
}

export async function moveToAct(act: JourneyPhase): Promise<void> {
  const app = mockApp()
  await app.org.setClock(organizer, { festivalTime: actTime(aurora, act), speed: 0 })
  await app.journey.simulateCrowd(organizer, undefined)
}
