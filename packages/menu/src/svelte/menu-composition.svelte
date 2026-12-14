<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { MenuProps } from '../svelte.ts'
  import { Menu as ComponentParts } from './ark/index.ts'
  import { ListItem } from '@spark/list-item/svelte.ts'
  import { Button } from '@spark/button/svelte.ts'
  import type { HTMLAttributes } from 'svelte/elements'

  let { trigger, triggerIcon, items, onCheckedChange, onAction, parts = {} }: MenuProps = $props()
  const iconOnly = $derived(!trigger && !!triggerIcon)

  // Row actions keep the pointer to themselves, so the row is not selected under them.
  const stop = (event: Event) => event.stopPropagation()

  // A key named by an action runs it on the highlighted row; zag ignores non-printable keys
  // it does not handle, so this runs after its own navigation.
  function runActionKey(event: KeyboardEvent & { currentTarget: EventTarget & HTMLDivElement }) {
    parts.content?.onkeydown?.(event)
    if (event.defaultPrevented) return
    const highlighted = event.currentTarget.querySelector('[data-highlighted]')
    const item = items.find((entry) => entry.value === highlighted?.getAttribute('data-value'))
    const action = item?.actions?.find((entry) => entry.key === event.key && !entry.disabled)
    if (!item || item.disabled || !action) return
    event.preventDefault()
    onAction?.(item.value, action.value)
  }
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Trigger data-icon-only={iconOnly ? '' : undefined} {...parts.trigger}>
    <ListItem icon={triggerIcon} label={trigger} />
  </ComponentParts.Trigger>
  <ComponentParts.Positioner {...parts.positioner}>
    <ComponentParts.Content {...parts.content} onkeydown={runActionKey}>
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
  {@const keys = item.actions?.flatMap((action) => (action.key ? [action.key] : [])) ?? []}
  <!-- Hidden from assistive technology: the row is one menuitem, and its keyboard path is
       announced through aria-keyshortcuts instead. -->
  {#snippet actions()}
    <span class="spark-menu-item-actions" aria-hidden="true">
      {#each item.actions ?? [] as action (action.value)}
        <Button.Root
          variant="inline"
          data-icon-only=""
          tabindex={-1}
          aria-label={action.label}
          title={action.key ? `${action.label} (${action.key})` : action.label}
          disabled={item.disabled || action.disabled}
          onpointerdown={stop}
          onmousedown={(event) => event.preventDefault()}
          onclick={(event) => {
            stop(event)
            onAction?.(item.value, action.value)
          }}
        >
          <span data-slot="icon" aria-hidden="true">{@render action.icon()}</span>
        </Button.Root>
      {/each}
    </span>
  {/snippet}
  <ListItem
    {...props}
    {...parts.listItem}
    aria-keyshortcuts={keys.length ? keys.join(' ') : undefined}
    icon={item.icon}
    endIcon={item.endIcon}
    description={item.description}
    shortcut={item.shortcut}
    indicator={item.actions?.length ? actions : undefined}
    checkbox={item.checked !== undefined}
  >
    {#snippet label()}<ComponentParts.ItemText {...parts.itemText}>{item.label}</ComponentParts.ItemText>{/snippet}
  </ListItem>
{/snippet}
