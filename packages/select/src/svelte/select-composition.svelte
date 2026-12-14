<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconCheck from '@tabler/icons-svelte-runes/icons/check'
  import IconChevronDown from '@tabler/icons-svelte-runes/icons/chevron-down'
  import type { SelectProps } from '../svelte.ts'
  import { Select as ComponentParts } from './ark/index.ts'
  import { createListCollection } from './ark/index.ts'
  import { ListItem } from '@spark/list-item/svelte.ts'

  let {
    label: fieldLabel,
    items,
    placeholder = 'Select an option',
    icon,
    indicator: triggerIndicator,
    itemIndicator,
    itemControl = 'indicator',
    parts = {},
  }: SelectProps = $props()
  const collection = $derived(createListCollection({ items }))
</script>

<ComponentParts.Root {...parts.root} {collection}>
  <ComponentParts.Label {...parts.label}>{@render fieldLabel()}</ComponentParts.Label>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.Trigger {...parts.trigger}>
      <ListItem {icon}>
        {#snippet label()}<ComponentParts.ValueText {...parts.valueText} {placeholder} />{/snippet}
        {#snippet indicator()}<ComponentParts.Indicator aria-hidden="true" {...parts.indicator}>{#if triggerIndicator}{@render triggerIndicator()}{:else}<IconChevronDown />{/if}</ComponentParts.Indicator>{/snippet}
      </ListItem>
    </ComponentParts.Trigger>
  </ComponentParts.Control>
  <ComponentParts.Positioner {...parts.positioner}>
    <ComponentParts.Content {...parts.content}>
      <!-- Content is the labelled, focusable listbox; drop zag's label and tab stop on the role-less List (axe aria-required-children). -->
      <ComponentParts.List aria-labelledby={null} tabindex={null} {...parts.list}>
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
  <ComponentParts.HiddenSelect {...parts.hiddenSelect} />
</ComponentParts.Root>

{#snippet optionIndicator()}
  <ComponentParts.ItemIndicator aria-hidden="true" {...parts.itemIndicator}>{#if itemIndicator}{@render itemIndicator()}{:else}<IconCheck />{/if}</ComponentParts.ItemIndicator>
{/snippet}
