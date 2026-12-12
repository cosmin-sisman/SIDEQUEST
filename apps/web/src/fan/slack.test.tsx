import '@/ds'

import { QueryClientProvider } from '@tanstack/react-query'
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { aurora } from '@sidequest/content'
import { mockApp } from '@/api/mock/host'
import { createAppRouter, createQueryClient } from '@/router'
import { setFan } from '@/session'

// The slack chip on Now (scenario D6) for the demo's fan: Mara in Food court at Sat 21:20, clock paused.

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const organizer = { kind: 'organizer' } as const

async function waitFor<T>(find: () => T | null | undefined, timeoutMs = 3000): Promise<T> {
  const start = Date.now()
  for (;;) {
    const found = find()
    if (found) return found
    if (Date.now() - start > timeoutMs) throw new Error('Timed out waiting for the element')
    await act(() => new Promise((resolve) => setTimeout(resolve, 20)))
  }
}

/** Each top-3 card on Now: its title, its last reason chip, and whether it has the warning tone. */
function topCards(container: HTMLElement) {
  return [...container.querySelectorAll<HTMLAnchorElement>('.fan-now__top .fan-quest-link')].map((link) => {
    const chips = [...link.querySelectorAll('.sq-quest__reasons > *')]
    return {
      title: link.querySelector('.sq-quest__title')?.textContent,
      last: chips.at(-1)?.textContent,
      tight: link.classList.contains('fan-quest-link--tight'),
    }
  })
}

describe('the slack chip on Now', () => {
  let root: Root | undefined
  let container: HTMLElement | undefined

  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
  })
  afterEach(() => {
    act(() => root?.unmount())
    container?.remove()
  })

  it('shows minutes to spare per top-3 quest, tight under 5, and follows Nova Kairo +30', async () => {
    const app = mockApp()
    await app.org.setClock(organizer, { festivalTime: aurora.demoOpensAt, speed: 0 })
    const { token } = await app.session.join({ kind: 'system' }, { nickname: 'Mara', genres: ['hiphop', 'house'], artistIds: ['nova-kairo'], isAdult: true })
    const id = (await app.session.fanIdForToken({ kind: 'system' }, { token }))!
    await app.fan.setZone({ kind: 'fan', id }, { zoneId: 'E' })
    setFan({ id, nickname: 'Mara', token })

    const queryClient = createQueryClient()
    const router = createAppRouter(queryClient, createMemoryHistory({ initialEntries: ['/now'] }))
    container = document.body.appendChild(document.createElement('div'))
    root = createRoot(container)
    await act(async () => {
      root!.render(
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>,
      )
    })

    await waitFor(() => topCards(container!).length === 3)
    expect(topCards(container)).toEqual([
      { title: 'Smoothie at Pulse', last: '19 min to spare', tight: false },
      { title: "Be at Ostra's set", last: '1 min to spare', tight: true },
      { title: 'Taco at Taco Lab', last: '14 min to spare', tight: false },
    ])

    // The demo's last step: Nova Kairo 30 minutes later gives Ostra 31 minutes to spare.
    const festival = await app.org.festival({ kind: 'system' })
    const nova = festival.concerts.find((c) => c.artistId === 'nova-kairo' && c.start.includes('T22:00'))!
    const later = (iso: string) => new Date(Date.parse(iso) + 30 * 60_000).toISOString()
    await app.org.moveConcert(organizer, { concertId: nova.id, start: later(nova.start), end: later(nova.end) })
    await act(() => queryClient.invalidateQueries())

    const ostra = await waitFor(() => topCards(container!).find((c) => c.title === "Be at Ostra's set" && c.last === '31 min to spare'))
    expect(ostra.tight).toBe(false)
  })
})
