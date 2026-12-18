/**
 * Storybook-only helper for loading states: hands `data` back after `delay` milliseconds, as a
 * request would, without touching the network. `reload` starts the wait again.
 */
import { useEffect, useState } from 'react'

export function useSimulatedLoad<T>(data: T, delay = 1500) {
  const [run, setRun] = useState(0)
  const [state, setState] = useState<{ loading: boolean; data: T | undefined }>({
    loading: true,
    data: undefined,
  })
  useEffect(() => {
    setState({ loading: true, data: undefined })
    const timer = setTimeout(() => setState({ loading: false, data }), delay)
    return () => clearTimeout(timer)
    // `data` is a fixture: only a reload restarts the wait.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, delay])
  return { ...state, reload: () => setRun((count) => count + 1) }
}
