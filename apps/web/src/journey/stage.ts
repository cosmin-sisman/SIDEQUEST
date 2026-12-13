// The demo stage's hands (mock mode only): it starts the festival again, signs in its two fans and
// moves everyone from act to act. It calls the same domain functions the screens call.
import { aurora } from '@sidequest/content'
import type { Actor, JourneyPhase } from '@sidequest/contracts'
import { mockApp } from '@/api/mock/host'
import { FRAME_PREFIX, getFan, setFan, setStaffKey } from '@/session'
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

/** Whether Mara reached Monday without doing anything on the way. */
export const weekendIsEmpty = async (): Promise<boolean> => (await mockApp().ideas.mine(maraAndAndrei()[0], undefined)).signals.length === 0

function maraAndAndrei(): [Actor, Actor] {
  const [mara, andrei] = PHONES.map(({ frame }): Actor => ({ kind: 'fan', id: getFan(frame)!.id }))
  return [mara!, andrei!]
}

/** Mara's weekend in one tap, for who opens After first: the same steps a person would tap, at the festival time they belong to. */
export async function liveTheWeekend(): Promise<void> {
  const app = mockApp()
  const [mara, andrei] = maraAndAndrei()
  const at = (festivalTime: string) => app.org.setClock(organizer, { festivalTime, speed: 0 })
  const checkIn = async (stationId: string) => app.checkin.code(mara, { code: (await app.checkin.station({ kind: 'system' }, { stationId })).code })

  await at(actTime(aurora, 'before'))
  for (const liked of [true, false, true]) {
    const { nextArtistId } = (await app.journey.mine(mara, undefined)).blind
    if (nextArtistId) await app.journey.rateBlind(mara, { artistId: nextArtistId, liked })
  }
  await app.journey.createCrew(mara, { name: 'Night Owls' })
  await at(aurora.demoOpensAt)
  await checkIn('st-padure')
  await app.journey.wantMate(mara, undefined)
  await app.journey.wantMate(andrei, undefined)
  const theirs = (await app.journey.mine(andrei, undefined)).mate.myCode
  if (theirs) await app.journey.meetMate(mara, { code: theirs })
  await at('2027-07-10T22:40:00+03:00')
  await checkIn('st-pulse')
  await app.fan.completeQuest(mara, { questId: 'q-cups' })
  await moveToAct('after')
}

export async function moveToAct(act: JourneyPhase): Promise<void> {
  const app = mockApp()
  await app.org.setClock(organizer, { festivalTime: actTime(aurora, act), speed: 0 })
  await app.journey.simulateCrowd(organizer, undefined)
}
