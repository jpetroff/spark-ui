<!-- A Markdown page. It reports its headings for the table of contents. -->
<script module lang="ts">
  export interface PageHeading {
    value: string
    label: string
    depth: number
  }
</script>

<script lang="ts">
  import { onMount } from 'svelte'
  import { clipboard } from '../copy.svelte'
  import Prose from './Prose.svelte'

  interface Props {
    source: string
    headings?: PageHeading[]
  }
  let { source, headings = $bindable([]) }: Props = $props()

  let page = $state<HTMLElement>()

  onMount(() => {
    headings = Array.from(page!.querySelectorAll('.prose > :is(h2, h3)[id]'), (heading) => ({
      value: heading.id,
      // The last child is the link to the section.
      label: Array.from(heading.childNodes, (node) =>
        node instanceof HTMLElement && node.matches('.anchor') ? '' : node.textContent,
      ).join(''),
      depth: Number(heading.tagName[1]),
    }))
    // Back and forward return to where the reader was, not to the heading.
    if (window.navigation?.transition?.navigationType === 'traverse') return
    // The page renders after the browser has already looked for the #heading in the URL.
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)))
    if (target) return holdInView(target)
  })

  /** Live components load later and push the target away, so follow it until the reader acts. */
  function holdInView(target: HTMLElement) {
    const observer = new ResizeObserver(() => target.scrollIntoView())
    const release = new AbortController()
    const stop = () => {
      observer.disconnect()
      release.abort()
    }
    for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
      addEventListener(type, stop, { capture: true, passive: true, signal: release.signal })
    }
    // Observing also reports the current size, which makes the first scroll.
    observer.observe(page!.firstElementChild!)
    return stop
  }
</script>

<div class="contents" bind:this={page}><Prose {source} /></div>
<div role="status" class:shown={clipboard.status}>{clipboard.status}</div>

<style>
  [role='status'] {
    position: fixed;
    border-radius: var(--radius-site);
    right: 24px;
    bottom: calc(var(--footer) + 16px);
    z-index: 10;
    max-width: calc(100vw - 48px);
    font: 500 14px/20px var(--font-sans);
  }
  .shown { padding: 10px 14px; background: var(--color-spark); color: var(--color-carbon); }
</style>
