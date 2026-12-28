<!-- A Markdown page with its table of contents. -->
<script lang="ts">
  import { onMount } from 'svelte'
  import { Toc } from '@spark/toc/svelte.ts'
  import { clipboard } from '../copy.svelte'
  import Prose from './Prose.svelte'

  let { source }: { source: string } = $props()

  let page = $state<HTMLElement>()
  let headings = $state.raw<{ value: string; label: string; depth: number }[]>([])

  onMount(() => {
    headings = Array.from(page!.querySelectorAll('.prose > :is(h2, h3)[id]'), (heading) => ({
      value: heading.id,
      // The last child is the link to the section.
      label: Array.from(heading.childNodes, (node) =>
        node instanceof HTMLElement && node.matches('.anchor') ? '' : node.textContent,
      ).join(''),
      depth: Number(heading.tagName[1]),
    }))
    // The page renders after the browser has already looked for the #heading in the URL.
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
  })
</script>

<div class="page" class:with-toc={headings.length > 2}>
  <div class="min-w-0" bind:this={page}><Prose {source} /></div>
  {#if headings.length > 2}
    <aside><Toc items={headings} /></aside>
  {/if}
</div>
<div role="status" class:shown={clipboard.status}>{clipboard.status}</div>

<style>
  aside { display: none; }
  @media (min-width: 1200px) {
    .with-toc {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 184px;
      gap: 48px;
    }
    aside {
      display: block;
      position: sticky;
      top: 40px;
      align-self: start;
      max-height: calc(100vh - 80px);
      overflow-y: auto;
    }
    aside :global([data-part='nav']) { inline-size: auto; }
    /* Long headings wrap instead of ending mid-word. */
    aside :global([data-combo='mid'] > span) { white-space: normal; }
  }
  [role='status'] {
    position: fixed;
    right: 24px;
    bottom: 24px;
    z-index: 10;
    max-width: calc(100vw - 48px);
    font: 500 14px/20px var(--font-sans);
  }
  .shown { padding: 10px 14px; background: var(--color-spark); color: var(--color-carbon); }
</style>
