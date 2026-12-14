import { useSyncExternalStore } from 'react'

/**
 * Hash routing for the playground: `#/components/sm` → `/components/sm`. Hashes need no
 * server rewrites, so the same links work in `pnpm dev` and in the static `vite build`.
 */
function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function readPath() {
  const path = window.location.hash.replace(/^#/, '').replace(/\/+$/, '')
  return path.startsWith('/') ? path : '/'
}

export function useHashPath() {
  return useSyncExternalStore(subscribe, readPath, () => '/')
}

export function href(path: string) {
  return `#${path}`
}
