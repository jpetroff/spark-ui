<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import { ListItem } from '@spark/list-item/svelte.ts'
  import IconCheck from '@tabler/icons-svelte-runes/icons/check'
  import IconChevronDown from '@tabler/icons-svelte-runes/icons/chevron-down'
  import IconX from '@tabler/icons-svelte-runes/icons/x'
  import type { ComboboxProps } from '../svelte.ts'
  import { Combobox as ComponentParts } from './ark/index.ts'
  import { createListCollection } from './ark/index.ts'
  import { Button } from '@spark/button/svelte.ts'
  import { Skeleton } from '@spark/skeleton/svelte.ts'
  import { untrack } from 'svelte'

  let { items, placeholder = 'Search', emptyText, clearLabel = 'Clear value', clearIcon, triggerLabel = 'Show options', indicator, itemIndicator, itemControl = 'indicator', loading = false, loadingCount = 4, loadingLabel = 'Loading', parts = {} }: ComboboxProps = $props()
  const checkbox = $derived(itemControl === 'checkbox')
  /* Placeholder rows take the leading column when real rows have one. */
  const skeletonIcon = $derived(checkbox || items.some((item) => !!item.icon))

  type SyncApi = { inputValue: string; value: string[]; selectedItems: unknown[]; syncSelectedItems(): void }
  /**
   * A selected value can arrive before its option. When its placeholder goes because the option
   * arrived, fill the input with its label, as Ark asks for asynchronous collections
   * (syncSelectedItems). Text the user typed is never replaced.
   */
  function syncWhenResolved(combobox: () => SyncApi) {
    return () => () => {
      const api = untrack(combobox)
      if (!api.inputValue && api.value.length > 0 && api.selectedItems.length === api.value.length) api.syncSelectedItems()
    }
  }
  let query = $state('')
  const collection = $derived.by(() => {
    const needle = query.trim().toLowerCase()
    return createListCollection({
      items: needle ? items.filter((item) => item.label.toLowerCase().includes(needle)) : items,
    })
  })
</script>

<ComponentParts.Root
  {loading}
  {...parts.root}
  {collection}
  onInputValueChange={(details) => {
    query = details.reason === 'input-change' ? details.inputValue : ''
    parts.root?.onInputValueChange?.(details)
  }}
>
  <!-- TODO(combo): the input with inline buttons is not a combo row yet. -->
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.Context>
      {#snippet render(combobox)}
        <!-- A value whose option has not loaded yet: hold its place over the empty input. The input stays mounted, so typing never loses focus. -->
        {@const pending = loading && !combobox().inputValue && combobox().value.length > combobox().selectedItems.length}
        {@const described: Record<string, string> = pending ? { 'aria-description': loadingLabel } : {}}
        <ComponentParts.Input {...parts.input} {...described} placeholder={pending ? undefined : placeholder} />
        {#if pending}<span data-value-pending="" aria-hidden="true" {@attach syncWhenResolved(combobox)}><Skeleton.Bar /></span>{/if}
      {/snippet}
    </ComponentParts.Context>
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
      {#if !loading}<ComponentParts.Empty {...parts.empty}>{#if emptyText}{@render emptyText()}{:else}No results{/if}</ComponentParts.Empty>{/if}
      <!-- Content is the labelled listbox; drop zag's label on the role-less List (axe aria-required-children). -->
      <ComponentParts.List aria-labelledby={null} {...parts.list}>
        <ListItem.Groups host={ComponentParts} items={collection.items}>
          {#snippet children(item)}
            <ComponentParts.Item data-combo="block" {...parts.item} {item}>
              {#if checkbox || item.icon}
                <span data-combo="leading" {...parts.leading}>
                  {#if checkbox}{@render checkmark()}{/if}
                  {#if item.icon}<span data-slot="icon" aria-hidden="true">{@render item.icon()}</span>{/if}
                </span>
              {/if}
              <span data-combo={item.description ? 'mid multiline' : 'mid'} {...parts.mid}>
                <ComponentParts.ItemText {...parts.itemText}>{item.label}</ComponentParts.ItemText>
                {#if item.description}<span>{item.description}</span>{/if}
              </span>
              {#if item.shortcut || item.endIcon || !checkbox}
                <span data-combo="trailing" {...parts.trailing}>
                  {#if item.shortcut}<kbd>{item.shortcut}</kbd>{/if}
                  {#if item.endIcon}<span data-slot="icon" aria-hidden="true">{@render item.endIcon()}</span>{/if}
                  {#if !checkbox}<ComponentParts.ItemIndicator aria-hidden="true" {...parts.itemIndicator}>{#if itemIndicator}{@render itemIndicator()}{:else}<IconCheck />{/if}</ComponentParts.ItemIndicator>{/if}
                </span>
              {/if}
            </ComponentParts.Item>
          {/snippet}
        </ListItem.Groups>
        {#if loading}
          {#each { length: loadingCount }, index (index)}
            <Skeleton.Item {index} icon={skeletonIcon} {...parts.skeleton} />
          {/each}
        {/if}
      </ComponentParts.List>
    </ComponentParts.Content>
  </ComponentParts.Positioner>
</ComponentParts.Root>

<!-- Decorative checkbox mark; drawn by the shared checkmark (base.css), it follows the data-state of its option. -->
{#snippet checkmark()}
  <span data-slot="checkmark" aria-hidden="true"><span data-slot="checkmark-box"><svg viewBox="0 0 16 16" data-mark="check" focusable="false"><path d="M3.5 8.5l3 3 6-7" /></svg><svg viewBox="0 0 16 16" data-mark="indeterminate" focusable="false"><path d="M4 8h8" /></svg></span></span>
{/snippet}
