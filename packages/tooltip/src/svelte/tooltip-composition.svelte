<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { TooltipProps } from '../svelte.ts'
  import { Tooltip as ComponentParts } from './ark/index.ts'

  let { content, children, showArrow = true, parts = {} }: TooltipProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Trigger {...parts.trigger}>{@render children()}</ComponentParts.Trigger>
  <ComponentParts.Positioner {...parts.positioner}>
    <ComponentParts.Content {...parts.content}>
      {#if showArrow}<ComponentParts.Arrow {...parts.arrow}><ComponentParts.ArrowTip /></ComponentParts.Arrow>{/if}
      {@render content()}
    </ComponentParts.Content>
  </ComponentParts.Positioner>
</ComponentParts.Root>
