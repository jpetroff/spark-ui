<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { MarqueeProps } from '../svelte.ts'
  import { Marquee as ComponentParts } from './ark/index.ts'

  let { items, edges = true, parts = {} }: MarqueeProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  {#if edges}<ComponentParts.Edge side="start" />{/if}
  <ComponentParts.Viewport {...parts.viewport}>
    <ComponentParts.Content {...parts.content}>
      {#each items as item, index (index)}<ComponentParts.Item {...parts.item}>{@render item()}</ComponentParts.Item>{/each}
    </ComponentParts.Content>
  </ComponentParts.Viewport>
  {#if edges}<ComponentParts.Edge side="end" />{/if}
</ComponentParts.Root>
