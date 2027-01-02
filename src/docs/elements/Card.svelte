<!-- <card title="Themes" href="/docs/guides/themes">, with the text on the next line -->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let { attributes = {}, children }: { attributes?: Record<string, string>; children?: Snippet } =
    $props()
</script>

<svelte:element this={attributes.href ? 'a' : 'div'} class="card" href={attributes.href}>
  <span class="title">{attributes.title}</span>
  <span class="text">{@render children?.()}</span>
</svelte:element>

<style>
  .card {
    display: grid;
    align-content: start;
    gap: 6px;
    padding: 20px;
    border-radius: var(--radius-site);
    box-shadow: 0 0 0 1px var(--color-ruling);
  }
  a.card:hover { background: var(--color-slab); }
  a.card:hover .title { color: var(--color-spark); }
  a.card:focus-visible { position: relative; }
  .title { color: var(--color-chalk); font-weight: 500; }
  .text { color: var(--color-ash); font-size: 16px; line-height: 1.45; }
</style>
