<script lang="ts">
  import '@spark/themes/modern/index.css'
  import { Toc } from '@spark/toc/svelte.ts'
  import Layout from '../Layout.svelte'
  import Markdown, { type PageHeading } from './Markdown.svelte'
  import { home, sections } from './pages'
  import { router } from './router.svelte'
  import StorybookIcon from '../assets/icon-storybook-inverse.svg?url'

  const page = $derived(router.view.page)
  const source = $derived(router.view.source)
  const title = $derived(page?.title ?? 'Page not found')
  let nav = $state<HTMLElement>()
  let menuOpen = $state(false)
  let headings = $state.raw<PageHeading[]>([])

  // A page can open from outside the list, so bring its link into view unless it already is.
  $effect(() => {
    void router.view
    menuOpen = false
    const current = nav?.querySelector<HTMLElement>('[aria-current]')
    if (!nav || !current) return
    const top = current.offsetTop - nav.scrollTop
    if (top < 0 || top + current.offsetHeight > nav.clientHeight) {
      nav.scrollTop = current.offsetTop - nav.clientHeight / 2
    }
  })
</script>

<svelte:head>
  <title>{title} | Spark UI</title>
</svelte:head>

{#snippet link(href: string, title: string)}
  <a class="block py-1 text-ash" {href} aria-current={page?.href === href ? 'page' : undefined}>
    {title}
  </a>
{/snippet}

<Layout pinned>
  <div class="docs">
    <div class="side">
      <button
        type="button"
        class="toggle w-full py-4 text-left font-medium"
        aria-expanded={menuOpen}
        aria-controls="docs-menu"
        onclick={() => (menuOpen = !menuOpen)}
      >
        {menuOpen ? 'Hide pages' : 'All pages'}
      </button>
      <nav bind:this={nav} id="docs-menu" class:open={menuOpen} aria-label="Documentation">
        {#if home}{@render link(home.href, home.title)}{/if}
        {#each sections as section}
          <div class="mt-6 mb-1 font-medium">{section.title}</div>
          {#if section.title == 'Components'}
            <a data-layout="row" data-combo="block" class="spark-docs-rich-link" href="/storybook">
              <img src={StorybookIcon} alt="Storybook Logo"/>
              <span>Available in&nbsp;Storybook</span>
            </a>
          {:else}
          {#each section.pages as { href, title }}
            {@render link(href, title)}
          {/each}
          {/if}
        {/each}
      </nav>
    </div>

    <article class="min-w-0">
      {#if page}
        {#if router.view.failed}
          <h1>{page.title}</h1>
          <p class="mt-5">This page couldn’t load. Check your connection and reload.</p>
        {:else if source?.trim()}
          <!-- The renderer numbers repeated heading ids, so each page needs its own. -->
          {#key page}<Markdown {source} bind:headings />{/key}
        {:else if source !== undefined}
          <h1>{page.title}</h1>
          <p class="mt-5">This page hasn’t been written yet.</p>
        {/if}
      {:else}
        <h1>Page not found</h1>
        <p class="mt-5">
          Nothing is published at this address. Go to the
          <a class="text-chalk underline underline-offset-4" href="/docs">documentation home</a>.
        </p>
      {/if}
    </article>

    <!-- The column stays when a page has no table of contents, so the content keeps its place. -->
    <aside data-density="sm">
      {#if source?.trim() && headings.length > 2}
        <!-- Toc keeps the heading elements it found, even when the next page has the same ids. -->
        {#key headings}<Toc items={headings} />{/key}
      {/if}
    </aside>
  </div>
  <!-- Screen readers announce the title only on a full page load. -->
  <div class="sr-only" role="status">{router.navigated ? title : ''}</div>
</Layout>

<style>
  /* The theme paints the root with its own surface. */
  :global(:root) {
    --sheet-width: 1366px;
    background: var(--color-carbon);
    scroll-padding-top: 80px;
  }
  .docs {
    --side: 224px;
    /* Text and elements share this width. data-layout="bleed" goes past it, see prose.css. */
    --content: 680px;
    /* What the header and footer leave of the screen. */
    --view: calc(100dvh - var(--header) - var(--footer));
    display: grid;
    grid-template-columns: var(--side) minmax(0, 1fr) var(--side);
    min-height: var(--view);
  }
  .side { border-right: 1px solid var(--color-ruling); }
  .toggle { display: none; }
  nav {
    position: sticky;
    top: var(--header);
    max-height: var(--view);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 32px 24px 40px 24px;
    font-size: 15px;
    line-height: 1.4;
  }
  nav a:hover, nav a[aria-current] { color: var(--color-spark); }
  article {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, var(--content)) minmax(0, 1fr);
    align-content: start;
    padding: 64px 32px 80px;
  }
  article > :global(*) { grid-column: 2; }
  article :global(.prose) { grid-column: 1 / -1; }
  aside {
    position: sticky;
    top: var(--header);
    align-self: start;
    max-height: var(--view);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 64px 24px 40px 0;
  }
  aside :global([data-part='nav']) { inline-size: auto; }
  /* Long headings wrap instead of ending mid-word. */
  aside :global([data-combo='mid'] > span) { white-space: normal; }
  h1 { font-size: clamp(32px, 3vw, 44px); }
  .spark-docs-rich-link {
    border: var(--color-ruling) 1px solid;
    border-radius: 4px;
    margin-inline: calc(-1 * var(--space-row-inline));
  }
  .spark-docs-rich-link > img {
    block-size: 24px;
  }
  @media (max-width: 1199px) {
    .docs { grid-template-columns: var(--side) minmax(0, 1fr); }
    aside { display: none; }
  }
  @media (max-width: 830px) {
    :global(:root) { scroll-padding-top: 0; }
    .docs { grid-template-columns: minmax(0, 1fr); min-height: 0; }
    .side {
      padding-inline: var(--inset);
      border-right: none;
      border-bottom: 1px solid var(--color-ruling);
    }
    .toggle { display: block; }
    nav {
      display: none;
      position: static;
      max-height: none;
      padding: 0 0 24px;
    }
    nav.open { display: block; }
    article { padding: 32px var(--inset) 56px; }
  }
</style>
