/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** The API origin. Empty means the same origin (in dev, Vite proxies `/api`). */
  readonly VITE_API_URL?: string
  /** `mock` answers in the browser; `http` calls the API. Default: mock. */
  readonly VITE_API_MODE?: 'mock' | 'http'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
