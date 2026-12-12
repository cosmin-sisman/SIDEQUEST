import type { Actor } from '@sidequest/contracts';
import type { TransportRequest } from '../transport';
import { mockApp } from './host';
import { compileRoutes, createMockTransport, type MockHandlers } from './registry';

// Every file in ./handlers is a slice's mock API. Add a file; never edit this one.
const modules = import.meta.glob<{ handlers?: MockHandlers }>(['./handlers/*.ts', '!./handlers/*.test.ts'], {
  eager: true,
});

const STAFF_KIND = { station: 'staff', organizer: 'organizer', brand: 'brand', artist: 'artist' } as const;

/**
 * The caller, as the API would authenticate it: a fan token through session.fanIdForToken, a
 * staff key as its role (mock mode accepts any key). A fan with no or an unknown token has no id,
 * so a fan-only query refuses it with `unauthorized`.
 */
async function resolveActor({ role, token }: TransportRequest): Promise<Actor> {
  if (role !== 'fan') return token ? { kind: STAFF_KIND[role], id: token } : { kind: STAFF_KIND[role] };
  if (!token) return { kind: 'fan' };
  const fanId = await mockApp().session.fanIdForToken({ kind: 'system' }, { token });
  return fanId ? { kind: 'fan', id: fanId } : { kind: 'fan' };
}

export const mockTransport = createMockTransport(compileRoutes(modules), resolveActor);
