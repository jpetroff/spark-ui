<script lang="ts">
  import type { Snippet } from 'svelte'

  let { attributes = {}, children }: { attributes?: Record<string, string>; children?: Snippet } =
    $props()
</script>

<div data-layout={attributes['data-layout']}>{@render children?.()}</div>

<style>
  div {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr));
    gap: 1px;
    padding: 1px;
  }
</style>
