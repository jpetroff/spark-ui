<!-- <steps> around an ordered list. Indent code and images to keep them inside a step. -->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let { attributes = {}, children }: { attributes?: Record<string, string>; children?: Snippet } =
    $props()
</script>

<div class="flow" data-layout={attributes['data-layout']}>{@render children?.()}</div>

<style>
  div > :global(ol) { max-width: none; padding: 0; counter-reset: step; list-style: none; }
  div > :global(ol > li > * + *) { margin-top: 14px; }
  div > :global(ol > li > p) { max-width: none; }
  div > :global(ol > li) {
    position: relative;
    min-width: 0;
    margin: 0;
    padding: 0 0 28px 48px;
    counter-increment: step;
  }
  div > :global(ol > li:last-child) { padding-bottom: 0; }
  div > :global(ol > li)::before {
    content: counter(step);
    position: absolute;
    top: 0;
    left: 0;
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: var(--radius-site);
    border: 1px solid var(--color-crossing);
    color: var(--color-spark);
    font: 500 14px/1 var(--font-mono);
  }
  div > :global(ol > li:not(:last-child))::after {
    content: '';
    position: absolute;
    top: 28px;
    bottom: 0;
    left: 14px;
    border-left: 1px solid var(--color-ruling);
  }
</style>
