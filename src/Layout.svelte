<script lang="ts">
  import type { Snippet } from 'svelte'
  import { sparkIcon } from './assets/icons.svelte'

  interface Props {
    children: Snippet
    /** Keeps the header on screen, except on small screens. */
    pinned?: boolean
  }
  let { children, pinned = false }: Props = $props()

  // '#' marks pages that don't exist yet.
  const links = [
    { href: '/docs', label: 'Docs' },
    { href: '#', label: 'Design principles' },
    { href: '#', label: 'Storybook' },
    { href: '/#installation', label: 'Installation' },
  ]
</script>

<div class="sheet mx-auto border-x border-ruling" class:pinned>
  <header class="flex min-h-20 flex-wrap items-center justify-between gap-3 border-b border-ruling">
    <a
      href="/"
      class="inline-flex items-center gap-3 text-[26px] leading-[1.2] font-[625] tracking-[-0.035em]"
    >
      {@render sparkIcon({ size: 36, class: 'text-spark' })}
      Spark UI
    </a>
    <nav class="flex flex-wrap font-medium text-ash" aria-label="Main">
      {#each links as { href, label }}
        <a class="header-nav-link" {href} aria-current={location.pathname.startsWith(href) ? 'true' : undefined}>{label}</a>
      {/each}
    </nav>
  </header>

  <main>{@render children()}</main>

  <footer class="flex items-center justify-between gap-6 border-t border-ruling text-ash">
    <span>Spark UI</span>
    <a href="#top">Back to top</a>
  </footer>
</div>

<style>
  /* Keeps anchors and focused elements clear of the footer. */
  :global(:root) { scroll-padding-bottom: 36px; }
  .sheet {
    /* Screen height taken by the pinned bars. */
    --header: 0px;
    --footer: 28px;
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
    --inset: 40px;
    --gutter: 0px;
    width: min(var(--sheet-width, 1280px), 100% - 2 * var(--gutter));
  }
  header, footer {
    padding-inline: calc(var(--inset) / 2) var(--inset);
  }
  .header-nav-link {
    font-family: var(--font-header);
  }
  main { flex: 1 0 auto; }
  .pinned { --header: 80px; }
  .pinned header {
    position: sticky;
    top: 0;
    z-index: 5;
    height: var(--header);
    background: var(--color-carbon);
  }
  footer {
    position: sticky;
    bottom: 0;
    z-index: 5;
    height: var(--footer);
    /* Covers the border of the last section. */
    margin-top: -1px;
    background: var(--color-carbon);
    font-size: 12px;
    line-height: 1;
  }
  footer a { display: flex; align-items: center; height: 100%; }
  footer a:focus-visible { outline-offset: -2px; }
  nav {
    column-gap: var(--inset);
    font-size: 15px;
    line-height: 1.3;
  }
  nav a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }
  nav a[aria-current] { color: var(--color-chalk); }
  nav a:hover { color: var(--color-spark); }
  @media (max-width: 1120px) {
    .sheet {
      --inset: 28px;
      --gutter: 32px;
    }
  }
  @media (max-width: 830px) {
    .sheet {
      --inset: 24px;
      --gutter: 16px;
    }
    .pinned { --header: 0px; }
    .pinned header { position: static; height: auto; }
    header { padding-block: 16px; }
    nav { column-gap: 20px; font-size: 14px; }
  }
  @media (max-width: 520px) {
    .sheet { --inset: 16px; }
    nav { column-gap: 16px; font-size: 13px; }
    nav a { min-height: 32px; }
  }
</style>
