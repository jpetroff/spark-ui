<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { MenuProps } from '../svelte.ts'
  import { Menu as ComponentParts } from './ark/index.ts'
  import { ListItem } from '@spark/list-item/svelte.ts'
  import type { HTMLAttributes } from 'svelte/elements'

  let { trigger, triggerIcon, items, onCheckedChange, parts = {} }: MenuProps = $props()
  const iconOnly = $derived(!trigger && !!triggerIcon)
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Trigger data-icon-only={iconOnly ? '' : undefined} {...parts.trigger}>
    <ListItem icon={triggerIcon} label={trigger} />
  </ComponentParts.Trigger>
  <ComponentParts.Positioner {...parts.positioner}>
    <ComponentParts.Content {...parts.content}>
      {#each items as item (item.value)}
        {#if item.checked === undefined}
          <ComponentParts.Item {...parts.item} value={item.value} valueText={item.label} disabled={item.disabled}>
            {#snippet asChild(props)}{@render row(item, props())}{/snippet}
          </ComponentParts.Item>
        {:else}
          <ComponentParts.CheckboxItem
            {...parts.checkboxItem}
            value={item.value}
            valueText={item.label}
            disabled={item.disabled}
            checked={item.checked}
            onCheckedChange={(checked) => onCheckedChange?.(item.value, checked)}
          >
            {#snippet asChild(props)}{@render row(item, props())}{/snippet}
          </ComponentParts.CheckboxItem>
        {/if}
      {/each}
    </ComponentParts.Content>
  </ComponentParts.Positioner>
</ComponentParts.Root>

{#snippet row(item: MenuProps['items'][number], props: HTMLAttributes<HTMLElement>)}
  <ListItem
    {...props}
    {...parts.listItem}
    icon={item.icon}
    endIcon={item.endIcon}
    description={item.description}
    shortcut={item.shortcut}
    checkbox={item.checked !== undefined}
  >
    {#snippet label()}<ComponentParts.ItemText {...parts.itemText}>{item.label}</ComponentParts.ItemText>{/snippet}
  </ListItem>
{/snippet}
