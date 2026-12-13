/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** The API origin. Empty means the same origin (in dev, Vite proxies `/api`). */
  readonly VITE_API_URL?: string
  /** `mock` answers in the browser; `http` calls the API. Default: mock. */
  readonly VITE_API_MODE?: 'mock' | 'http'
  /** The live app only: which of its two addresses this build is for, and both addresses (src/surface.ts). */
  readonly VITE_SURFACE?: 'fan' | 'admin'
  readonly VITE_FAN_URL?: string
  readonly VITE_ADMIN_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
