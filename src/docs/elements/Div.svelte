<!-- <div data-layout="bleed"> around Markdown that has no tag of its own, such as a table -->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let { attributes = {}, children }: { attributes?: Record<string, string>; children?: Snippet } =
    $props()
</script>

<div {...attributes} class={['flow', attributes.class]}>{@render children?.()}</div>
