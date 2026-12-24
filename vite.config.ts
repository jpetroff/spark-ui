import react from '@vitejs/plugin-react'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Connect, type Plugin } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { viteAliases } from './scripts/vendor/aliases.ts'
import tsconfig from './tsconfig.json' with { type: 'json' }

// Registry clients must get JSON or a clear 404, never the app's HTML fallback. `/r/` files are
// read from disk here: Vite's public-file index can lag behind a `registry:build` that adds files.
function registryRoutes(): Plugin {
  const handler =
    (folder: string): Connect.NextHandleFunction =>
    (req, res, next) => {
      const pathname = decodeURIComponent((req.url ?? '').split('?')[0]!)
      if (!pathname.startsWith('/r/')) return next()
      const file = path.resolve(folder, `.${pathname}`)
      if (
        file.startsWith(folder + path.sep) &&
        fs.statSync(file, { throwIfNoEntry: false })?.isFile()
      ) {
        res.setHeader('Content-Type', 'application/json')
        res.end(fs.readFileSync(file))
        return
      }
      res.statusCode = 404
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ error: `Registry item not found: ${pathname}` }))
    }
  return {
    name: 'spark-registry-routes',
    configureServer(server) {
      server.middlewares.use(handler(server.config.publicDir))
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler(path.resolve(server.config.root, server.config.build.outDir)))
    },
  }
}

export default defineConfig({
  plugins: [react(), svelte(), tailwindcss(), registryRoutes()],
  resolve: {
    tsconfigPaths: true,
    alias: viteAliases(
      tsconfig.compilerOptions.paths,
      fileURLToPath(new URL('.', import.meta.url)),
    ),
    dedupe: ['react', 'react-dom'],
  },
  server: {
    allowedHosts: true,
  },
})
