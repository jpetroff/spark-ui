import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import { coderHosts } from './coder-hosts.ts'
import { fsDeny, resolve } from './vite.shared.ts'

// The internal display bench: serves whatever is in src-display/, without the registry.
export default defineConfig({
  root: fileURLToPath(new URL('src-display', import.meta.url)),
  // The landing server uses the default cache; sharing it would break running both at once.
  cacheDir: fileURLToPath(new URL('node_modules/.vite-display', import.meta.url)),
  publicDir: false,
  plugins: [react()],
  resolve,
  server: {
    port: 5174,
    strictPort: true,
    allowedHosts: coderHosts(5174),
    fs: { deny: fsDeny },
  },
})
