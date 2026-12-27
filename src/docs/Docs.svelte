<script lang="ts">
  import '@spark/themes/modern/index.css'
  import Layout from '../Layout.svelte'
  import Markdown from './Markdown.svelte'
  import { findPage, sections } from './pages'

  const page = findPage(location.pathname)
  let menuOpen = $state(false)

  // Every page load starts the long list at the top, so bring the current page back into view.
  function showCurrent(nav: HTMLElement) {
    const current = nav.querySelector<HTMLElement>('[aria-current]')
    if (current) nav.scrollTop = current.offsetTop - nav.clientHeight / 2
  }
</script>

<svelte:head>
  <title>{page?.title ?? 'Page not found'} | Spark UI</title>
</svelte:head>

{#snippet link(href: string, title: string)}
  <a class="block py-1 text-ash" {href} aria-current={page?.href === href ? 'page' : undefined}>
    {title}
  </a>
{/snippet}

<Layout>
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
      <nav use:showCurrent id="docs-menu" class:open={menuOpen} aria-label="Documentation">
        {@render link('/docs', 'Documentation')}
        {#each sections as section}
          <div class="mt-6 mb-1 font-medium">{section.title}</div>
          {#each section.pages as { href, title }}
            {@render link(href, title)}
          {/each}
        {/each}
      </nav>
    </div>

    <article class="min-w-0">
      {#if page}
        {#await page.load() then source}
          {#if source.trim()}
            <Markdown {source} />
          {:else}
            <h1>{page.title}</h1>
            <p class="mt-5">This page hasn’t been written yet.</p>
          {/if}
        {:catch}
          <h1>{page.title}</h1>
          <p class="mt-5">This page couldn’t load. Check your connection and reload.</p>
        {/await}
      {:else}
        <h1>Page not found</h1>
        <p class="mt-5">
          Nothing is published at this address. Go to the
          <a class="text-chalk underline underline-offset-4" href="/docs">documentation home</a>.
        </p>
      {/if}
    </article>
  </div>
</Layout>

<style>
  /* The theme paints the root with its own surface. */
  :global(:root) { background: var(--color-carbon); }
  .docs {
    display: grid;
    grid-template-columns: 264px minmax(0, 1fr);
    border-bottom: 1px solid var(--color-ruling);
  }
  .side { border-right: 1px solid var(--color-ruling); }
  .toggle { display: none; }
  nav {
    position: sticky;
    top: 0;
    max-height: 100vh;
    overflow-y: auto;
    padding: 40px 24px 40px var(--inset);
    font-size: 15px;
    line-height: 1.4;
  }
  nav a:hover, nav a[aria-current] { color: var(--color-spark); }
  article {
    min-height: 70vh;
    padding: 40px var(--inset) 80px;
  }
  h1 { font-size: clamp(32px, 3vw, 44px); }
  @media (max-width: 830px) {
    .docs { grid-template-columns: minmax(0, 1fr); }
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
    article { padding-block: 32px 56px; }
  }
</style>
