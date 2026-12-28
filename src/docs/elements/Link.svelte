<script lang="ts">
  import type { Snippet } from 'svelte'

  let { href = '', title, children }: { href?: string; title?: string; children?: Snippet } =
    $props()
  const external = $derived(/^https?:/.test(href) && !href.startsWith(location.origin))
</script>

<a {href} {title} class:external>{@render children?.()}</a>
