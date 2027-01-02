import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { coderHosts } from '../coder-hosts.ts'
import { fsDeny, resolve } from '../vite.shared.ts'

// Svelte and Tailwind are here for the landing page story in packages/styles/mesh.stories.tsx.
export default defineConfig({
  // Storybook copies this folder into its build. The registry ships with the landing instead.
  publicDir: false,
  plugins: [react(), svelte(), tailwindcss()],
  resolve,
  server: {
    allowedHosts: coderHosts(6006),
    fs: { deny: fsDeny },
  },
})
