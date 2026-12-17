<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { SegmentGroupProps } from '../svelte.ts'
  import { SegmentGroup as ComponentParts } from './ark/index.ts'

  let { items, parts = {} }: SegmentGroupProps = $props()

</script>

<ComponentParts.Root orientation="horizontal" {...parts.root}>
  {#each items as item (item.value)}
    {@const iconOnly = !!item.iconOnly && !!item.icon}
    <ComponentParts.Item
      data-combo={iconOnly ? 'block square' : 'block'}
      {...parts.item}
      value={item.value}
      disabled={item.disabled}
      data-icon-only={iconOnly ? '' : undefined}
      title={iconOnly ? item.label : undefined}
    >
      <ComponentParts.ItemControl {...parts.itemControl} />
      {#if item.icon}<span data-slot="icon" data-combo="leading" aria-hidden="true">{@render item.icon()}</span>{/if}
      {#if iconOnly}
        <ComponentParts.ItemText
          {...parts.itemText}
          class={['spark-visually-hidden', parts.itemText?.class].filter(Boolean).join(' ')}
        >{item.label}</ComponentParts.ItemText>
      {:else}
        <span data-combo="mid"><ComponentParts.ItemText {...parts.itemText}>{item.label}</ComponentParts.ItemText></span>
      {/if}
      <ComponentParts.ItemHiddenInput {...parts.itemHiddenInput} />
    </ComponentParts.Item>
  {/each}
</ComponentParts.Root>
