<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconCheck from '@tabler/icons-svelte-runes/icons/check'
  import IconChevronDown from '@tabler/icons-svelte-runes/icons/chevron-down'
  import IconX from '@tabler/icons-svelte-runes/icons/x'
  import type { ComboboxProps } from '../svelte.ts'
  import { Combobox as ComponentParts } from './ark/index.ts'
  import { createListCollection } from './ark/index.ts'
  import { ListItem } from '@spark/list-item/svelte.ts'
  import { Button } from '@spark/button/svelte.ts'

  let { label: fieldLabel, items, placeholder = 'Search', emptyText, clearLabel = 'Clear value', clearIcon, triggerLabel = 'Show options', indicator, itemIndicator, itemControl = 'indicator', parts = {} }: ComboboxProps = $props()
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
  <ComponentParts.Label {...parts.label}>{@render fieldLabel()}</ComponentParts.Label>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.Input {...parts.input} {placeholder} />
    <ComponentParts.ClearTrigger aria-label={clearLabel} title={clearLabel} {...parts.clearTrigger}>
      {#snippet asChild(props)}
        <Button.Root variant="inline" backdrop data-icon-only="" {...props()}><span data-slot="icon" aria-hidden="true">{#if clearIcon}{@render clearIcon()}{:else}<IconX />{/if}</span></Button.Root>
      {/snippet}
    </ComponentParts.ClearTrigger>
    <ComponentParts.Trigger aria-label={triggerLabel} {...parts.trigger}>
      {#snippet asChild(props)}
        <Button.Root variant="inline" backdrop data-icon-only="" {...props()}><span data-slot="icon" aria-hidden="true">{#if indicator}{@render indicator()}{:else}<IconChevronDown />{/if}</span></Button.Root>
      {/snippet}
    </ComponentParts.Trigger>
  </ComponentParts.Control>
  <ComponentParts.Positioner {...parts.positioner}>
    <ComponentParts.Content {...parts.content}>
      <ComponentParts.Empty {...parts.empty}>{#if emptyText}{@render emptyText()}{:else}No results{/if}</ComponentParts.Empty>
      <!-- Content is the labelled listbox; drop zag's label on the role-less List (axe aria-required-children). -->
      <ComponentParts.List aria-labelledby={null} {...parts.list}>
        {#each collection.items as item (item.value)}
          <ComponentParts.Item {...parts.item} {item}>
            {#snippet asChild(props)}
              <ListItem
                {...props()}
                {...parts.listItem}
                icon={item.icon}
                endIcon={item.endIcon}
                description={item.description}
                shortcut={item.shortcut}
                checkbox={itemControl === 'checkbox'}
                indicator={itemControl === 'checkbox' ? undefined : optionIndicator}
              >
                {#snippet label()}<ComponentParts.ItemText {...parts.itemText}>{item.label}</ComponentParts.ItemText>{/snippet}
              </ListItem>
            {/snippet}
          </ComponentParts.Item>
        {/each}
      </ComponentParts.List>
    </ComponentParts.Content>
  </ComponentParts.Positioner>
</ComponentParts.Root>

{#snippet optionIndicator()}
  <ComponentParts.ItemIndicator aria-hidden="true" {...parts.itemIndicator}>{#if itemIndicator}{@render itemIndicator()}{:else}<IconCheck />{/if}</ComponentParts.ItemIndicator>
{/snippet}
