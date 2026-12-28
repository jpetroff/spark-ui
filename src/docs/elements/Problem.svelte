<!-- Tells the author what is wrong, where the element would have been. -->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let { children }: { children: Snippet } = $props()
</script>

<span role="alert">{@render children()}</span>

<style>
  span { color: var(--color-text-danger); font: 14px/1.5 var(--font-mono); }
</style>
