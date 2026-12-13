import { MutationCache, QueryClient } from '@tanstack/react-query'
import { createRouter, type RouterHistory } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { surface } from './surface'

export function createQueryClient() {
  const client: QueryClient = new QueryClient({
    defaultOptions: { queries: { staleTime: 10_000, retry: 1 } },
    // The live app's server does not stream a write back, so the screens ask again after their own.
    // On mutations only: some reads are a POST, and refreshing after those would never end.
    mutationCache: new MutationCache({ onSuccess: () => void (surface && client.invalidateQueries()) }),
  })
  return client
}

export function createAppRouter(queryClient: QueryClient, history?: RouterHistory) {
  return createRouter({
    routeTree,
    history,
    context: { queryClient },
    defaultPreload: 'intent',
    scrollRestoration: true,
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof createAppRouter>
  }
}
