<script lang="ts">
  import type { Snippet } from 'svelte'
  import SparkIcon from './SparkIcon.svelte'

  let { children }: { children: Snippet } = $props()

  // '#' marks pages that don't exist yet.
  const links = [
    { href: '/docs', label: 'Docs' },
    { href: '#', label: 'Design principles' },
    { href: '#', label: 'Storybook' },
    { href: '#', label: 'Installation' },
  ]
</script>

<div class="sheet mx-auto border-x border-ruling">
  <header class="flex min-h-20 flex-wrap items-center justify-between gap-3 border-b border-ruling">
    <a
      href="/"
      class="inline-flex items-center gap-3 text-[26px] leading-[1.2] font-[625] tracking-[-0.035em]"
    >
      <SparkIcon size={36} class="text-spark" />
      Spark UI
    </a>
    <nav class="flex flex-wrap font-medium text-ash" aria-label="Main">
      {#each links as { href, label }}
        <a {href} aria-current={location.pathname.startsWith(href) ? 'true' : undefined}>{label}</a>
      {/each}
    </nav>
  </header>

  <main>{@render children()}</main>

  <footer class="flex items-center justify-between gap-6 py-6 text-[15px] leading-[1.4] text-ash">
    <span>Spark UI</span>
    <a class="underline underline-offset-4" href="#top">Back to top</a>
  </footer>
</div>

<style>
  .sheet {
    --inset: 40px;
    --gutter: 0px;
    width: min(1280px, 100% - 2 * var(--gutter));
  }
  header, footer {
    padding-inline: var(--inset);
  }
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
    header { padding-block: 16px; }
    nav { column-gap: 20px; font-size: 14px; }
  }
  @media (max-width: 520px) {
    .sheet { --inset: 16px; }
    nav { column-gap: 16px; font-size: 13px; }
    nav a { min-height: 32px; }
  }
</style>
