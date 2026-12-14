<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconCheck from '@tabler/icons-svelte-runes/icons/check'
  import type { ListboxProps } from '../svelte.ts'
  import { Listbox as ComponentParts } from './ark/index.ts'
  import { createListCollection } from './ark/index.ts'
  import { ListItem } from '@spark/list-item/svelte.ts'

  let { label: fieldLabel, items, itemIndicator, itemControl = 'indicator', parts = {} }: ListboxProps = $props()
  const collection = $derived(createListCollection({ items }))
</script>

<ComponentParts.Root {...parts.root} {collection}>
  <ComponentParts.Label {...parts.label}>{@render fieldLabel()}</ComponentParts.Label>
  <ComponentParts.Content {...parts.content}>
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
  </ComponentParts.Content>
</ComponentParts.Root>

{#snippet optionIndicator()}
  <ComponentParts.ItemIndicator aria-hidden="true" {...parts.itemIndicator}>{#if itemIndicator}{@render itemIndicator()}{:else}<IconCheck />{/if}</ComponentParts.ItemIndicator>
{/snippet}
