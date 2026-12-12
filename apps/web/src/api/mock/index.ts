import { compileRoutes, createMockTransport, type MockHandlers } from './registry'

// Every file in ./handlers is a slice's mock API. Add a file; never edit this one.
const modules = import.meta.glob<{ handlers?: MockHandlers }>(['./handlers/*.ts', '!./handlers/*.test.ts'], {
  eager: true,
})

export const mockTransport = createMockTransport(compileRoutes(modules))
