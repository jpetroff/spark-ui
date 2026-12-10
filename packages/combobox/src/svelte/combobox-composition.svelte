<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { ComboboxProps } from '../svelte.ts'
  import { Combobox as ComponentParts } from './ark/index.ts'
  import { createListCollection } from './ark/index.ts'

  let { label, items, placeholder = 'Search', emptyText, clearLabel = 'Clear value', clearIcon, triggerLabel = 'Show options', indicator, itemIndicator, parts = {} }: ComboboxProps = $props()
  let query = $state('')
  const collection = $derived.by(() => {
    const needle = query.trim().toLowerCase()
    return createListCollection({
      items: needle ? items.filter((item) => item.label.toLowerCase().includes(needle)) : items,
    })
  })
</script>

<ComponentParts.Root
  {...parts.root}
  {collection}
  onInputValueChange={(details) => {
    query = details.reason === 'input-change' ? details.inputValue : ''
    parts.root?.onInputValueChange?.(details)
  }}
>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.Input {...parts.input} {placeholder} />
    <ComponentParts.ClearTrigger aria-label={clearLabel} title={clearLabel} {...parts.clearTrigger}><span data-slot="icon" aria-hidden="true">{#if clearIcon}{@render clearIcon()}{:else}×{/if}</span></ComponentParts.ClearTrigger>
    <ComponentParts.Trigger aria-label={triggerLabel} {...parts.trigger}><span data-slot="icon" aria-hidden="true">{#if indicator}{@render indicator()}{:else}▾{/if}</span></ComponentParts.Trigger>
  </ComponentParts.Control>
  <ComponentParts.Positioner {...parts.positioner}>
    <ComponentParts.Content {...parts.content}>
      <ComponentParts.Empty {...parts.empty}>{#if emptyText}{@render emptyText()}{:else}No results{/if}</ComponentParts.Empty>
      <ComponentParts.List {...parts.list}>
        {#each collection.items as item (item.value)}
          <ComponentParts.Item {...parts.item} {item}>
            {#if item.icon}<span data-slot="icon" aria-hidden="true">{@render item.icon()}</span>{/if}
            <ComponentParts.ItemText {...parts.itemText}>{item.label}</ComponentParts.ItemText>
            <ComponentParts.ItemIndicator aria-hidden="true" {...parts.itemIndicator}>{#if itemIndicator}{@render itemIndicator()}{:else}✓{/if}</ComponentParts.ItemIndicator>
          </ComponentParts.Item>
        {/each}
      </ComponentParts.List>
    </ComponentParts.Content>
  </ComponentParts.Positioner>
</ComponentParts.Root>
