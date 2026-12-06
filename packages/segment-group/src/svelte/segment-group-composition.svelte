<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { SegmentGroupProps } from '../svelte.ts'
  import { SegmentGroup as ComponentParts } from './ark/index.ts'

  let { label, items, parts = {} }: SegmentGroupProps = $props()

</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  {#each items as item (item.value)}
    {@const iconOnly = !!item.iconOnly && !!item.icon}
    <ComponentParts.Item
      {...parts.item}
      value={item.value}
      disabled={item.disabled}
      data-icon-only={iconOnly ? '' : undefined}
      title={iconOnly ? item.label : undefined}
    >
      <ComponentParts.ItemControl {...parts.itemControl} />
      {#if item.icon}<span data-slot="icon" aria-hidden="true">{@render item.icon()}</span>{/if}
      <ComponentParts.ItemText
        {...parts.itemText}
        class={[iconOnly && 'spark-visually-hidden', parts.itemText?.class].filter(Boolean).join(' ') || undefined}
      >{item.label}</ComponentParts.ItemText>
      <ComponentParts.ItemHiddenInput {...parts.itemHiddenInput} />
    </ComponentParts.Item>
  {/each}
</ComponentParts.Root>
