<script lang="ts">
  import type { Snippet } from 'svelte'

  let { depth, id, children }: { depth: number; id?: string; children?: Snippet } = $props()
</script>

<svelte:element this={`h${depth}`} {id}>
  {@render children?.()}{#if id && depth > 1}<a
      class="anchor"
      href="#{id}"
      aria-label="Link to this section">#</a
    >{/if}
</svelte:element>
