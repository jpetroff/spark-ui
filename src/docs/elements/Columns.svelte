<!-- Equal columns that stack on small screens. Each child element is a column: <column>, <do>. -->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let { children }: { children?: Snippet } = $props()
</script>

<div>{@render children?.()}</div>

<style>
  div {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
    gap: 28px;
  }
</style>
