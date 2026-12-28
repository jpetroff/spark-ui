import { tick } from 'svelte'
import { findPage, type Page } from './pages'
import { inDocs } from './path'

interface View {
  /** Missing when nothing is published at the address. */
  page?: Page
  /** Markdown of the page, missing until the first page has loaded. */
  source?: string
  failed?: boolean
}

let view = $state.raw<View>({ page: findPage(location.pathname) })
let navigated = $state(false)
let latest = 0

/** The page on screen. It changes once the next page has loaded, so the old one stays until then. */
export const router = {
  get view() {
    return view
  },
  /** False until the reader follows a link within the docs. */
  get navigated() {
    return navigated
  },
}

async function show(pathname: string, onError: (page?: Page) => void) {
  const request = ++latest
  const page = findPage(pathname)
  try {
    const source = await page?.load()
    // The reader has already chosen another page.
    if (request !== latest) return false
    view = { page, source }
    // The browser scrolls when this settles, so the page has to be in the document by then.
    await tick()
    return true
  } catch {
    if (request === latest) onError(page)
    return false
  }
}

show(location.pathname, (page) => (view = { page, failed: true }))

// Browsers without the Navigation API load each page in full. So do links that leave the docs:
// the Spark theme that Docs imports must not reach the landing page.
window.navigation?.addEventListener('navigate', (event) => {
  const { pathname } = new URL(event.destination.url)
  if (!event.canIntercept || event.hashChange || event.navigationType === 'reload') return
  if (event.downloadRequest !== null || event.formData || !inDocs(pathname)) return

  event.intercept({
    async handler() {
      // A new release removes the files that an open tab still refers to; a reload finds the new ones.
      if (await show(pathname, () => location.reload())) navigated = true
    },
  })
})
