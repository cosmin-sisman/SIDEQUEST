import '@/ds'

import { QueryClientProvider } from '@tanstack/react-query'
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createAppRouter, createQueryClient } from './router'
import { fan } from './copy/fan'
import { setFan } from './session'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
// jsdom has no ResizeObserver. The stage of the Full app screens watches its view with one, to fit the
// page to the window; in a test the window never changes, so an observer that sees nothing will do.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
}

function routerAt(path: string) {
  const queryClient = createQueryClient()
  const router = createAppRouter(queryClient, createMemoryHistory({ initialEntries: [path] }))
  return { queryClient, router }
}

async function waitFor<T>(find: () => T | null | undefined, timeoutMs = 2000): Promise<T> {
  const start = Date.now()
  for (;;) {
    const found = find()
    if (found) return found
    if (Date.now() - start > timeoutMs) throw new Error('Timed out waiting for the element')
    await act(() => new Promise((resolve) => setTimeout(resolve, 20)))
  }
}

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
})

describe('the / route', () => {
  it('sends a visitor without a session to the launch screen of the Full app design', async () => {
    const { router } = routerAt('/')
    await router.load()
    expect(router.state.location.pathname).toBe('/app')
  })

  it('sends a fan with a session to /now', async () => {
    setFan({ id: 'fan_test', nickname: 'Mira Test', token: 'token-test' })
    const { router } = routerAt('/')
    await router.load()
    expect(router.state.location.pathname).toBe('/now')
  })
})

describe('/join', () => {
  let root: Root | undefined
  let container: HTMLElement | undefined

  afterEach(() => {
    act(() => root?.unmount())
    container?.remove()
  })

  it('renders inside the night layout, without the tab bar', async () => {
    const { queryClient, router } = routerAt('/join')
    container = document.body.appendChild(document.createElement('div'))
    root = createRoot(container)
    await act(async () => {
      root!.render(
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>,
      )
    })

    const heading = await waitFor(() =>
      [...container!.querySelectorAll('h1')].find((h) => h.textContent === fan.join.title),
    )
    expect(heading.closest('.sq-night')).not.toBeNull()
    expect(container.querySelector('nav[aria-label="Main"]')).toBeNull()
  })
})

describe('/app, the Full app design', () => {
  let root: Root | undefined
  let container: HTMLElement | undefined

  afterEach(() => {
    act(() => root?.unmount())
    container?.remove()
  })

  async function open(path: string) {
    const { queryClient, router } = routerAt(path)
    container = document.body.appendChild(document.createElement('div'))
    root = createRoot(container)
    await act(async () => {
      root!.render(
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>,
      )
    })
    return (text: string) => waitFor(() => [...container!.querySelectorAll('h1')].find((h) => h.textContent === text))
  }

  it('shows a screen at its address, with a field one can type in and links to the next screens', async () => {
    const heading = await open('/app/sign-up')
    const title = await heading('Create your account')
    const screen = title.closest('.sqa')!
    expect(screen.querySelector<HTMLInputElement>('input[aria-label="Email"]')?.value).toBe('ana@example.com')
    expect([...screen.querySelectorAll('a')].map((a) => a.getAttribute('href'))).toContain('/app/verify')
  })

  it('shows the design\'s own screen for an address it does not have', async () => {
    const heading = await open('/app/no-such-screen')
    expect(await heading('This quest has moved on')).toBeTruthy()
  })
})
