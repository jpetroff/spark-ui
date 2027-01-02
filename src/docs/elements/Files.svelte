<!-- <files> around a nested list. Items with a nested list are folders; **bold** marks an item. -->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let { attributes = {}, children }: { attributes?: Record<string, string>; children?: Snippet } =
    $props()
</script>

<div data-layout={attributes['data-layout']}>{@render children?.()}</div>

<style>
  div {
    padding: 18px 20px;
    overflow-x: auto;
    border-radius: var(--radius-site);
    border: 1px solid var(--color-ruling);
    background: var(--color-jet);
    color: var(--color-ash);
    font: 14px/28px var(--font-mono);
  }
  div :global(ul ul) { margin-left: 6px; padding-left: 20px; border-left: 1px solid var(--color-ruling); }
  div :global(ul ul > li) { position: relative; }
  div :global(ul ul > li)::before {
    content: '';
    position: absolute;
    top: 14px;
    left: -20px;
    width: 12px;
    border-top: 1px solid var(--color-ruling);
  }
  div :global(li:has(> ul)) { color: var(--color-chalk); }
  div :global(li:has(> ul) li:not(:has(> ul))) { color: var(--color-ash); }
  div :global(strong) { color: var(--color-spark); font-weight: 500; }
</style>
