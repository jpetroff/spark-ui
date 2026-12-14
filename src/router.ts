import { useSyncExternalStore } from 'react'

/**
 * Hash routing for the playground: `#/components/sm` → `/components/sm`. Hashes need no
 * server rewrites, so the same links work in `pnpm dev` and in the static `vite build`.
 * Without a hash the real path counts too, so `/test/button` opens the same page as
 * `#/test/button` wherever the server falls back to index.html (as `pnpm dev` does).
 */
function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  window.addEventListener('popstate', onChange)
  return () => {
    window.removeEventListener('hashchange', onChange)
    window.removeEventListener('popstate', onChange)
  }
}

function readPath() {
  const { hash, pathname } = window.location
  const path = (hash ? hash.replace(/^#/, '') : pathname).replace(/\/+$/, '')
  return path.startsWith('/') ? path : '/'
}

export function useHashPath() {
  return useSyncExternalStore(subscribe, readPath, () => '/')
}

export function href(path: string) {
  return `#${path}`
}
