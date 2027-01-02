import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Connect, type Plugin } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import { coderHosts } from './coder-hosts.ts'
import { fsDeny, resolve } from './vite.shared.ts'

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

// The public landing page in src/, with the shadcn registry at /r/.
export default defineConfig({
  plugins: [
    svelte(),
    tailwindcss(),
    registryRoutes(),
    {
      name: 'spark-local-storybook',
      configureServer(server) {
        // The public host serves the catalog at /storybook. Use the local build when available.
        server.middlewares.use((req, res, next) => {
          if (req.url !== '/storybook' || !fs.existsSync('storybook-static/index.html'))
            return next()
          res.writeHead(302, { Location: '/storybook-static/' })
          res.end()
        })
      },
    },
  ],
  resolve,
  server: {
    // Local registry items link to this port (see scripts/registry.ts), so never pick another.
    port: 5173,
    strictPort: true,
    allowedHosts: coderHosts(5173),
    fs: { deny: fsDeny },
  },
})
