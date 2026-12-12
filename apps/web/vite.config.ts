/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const src = fileURLToPath(new URL('./src', import.meta.url))
const designSystem = fileURLToPath(new URL('../../design-system', import.meta.url))
const repoRoot = fileURLToPath(new URL('../..', import.meta.url))

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    // The router plugin comes before react(): it generates src/routeTree.gen.ts.
    plugins: [tanstackRouter({ target: 'react', autoCodeSplitting: true }), react()],
    resolve: { alias: { '@': src, '@ds': designSystem } },
    server: {
      port: 5174,
      strictPort: true,
      // The design system lives at the repo root, outside this app.
      fs: { allow: [repoRoot] },
      proxy: { '/api': { target: env.API_PROXY_TARGET || 'http://localhost:3000', changeOrigin: true } },
    },
    // `pnpm tunnel` serves the build to phones through a trycloudflare.com host; /api uses server.proxy.
    preview: { port: 5174, strictPort: true, allowedHosts: ['.trycloudflare.com'] },
    test: { environment: 'jsdom' },
  }
})
