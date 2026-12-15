<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconChevronDown from '@tabler/icons-svelte-runes/icons/chevron-down'
  import type { AccordionProps } from '../svelte.ts'
  import { Accordion as ComponentParts } from './ark/index.ts'

  let { items, indicator, parts = {} }: AccordionProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  {#each items as item (item.value)}
    <ComponentParts.Item {...parts.item} value={item.value} disabled={item.disabled}>
      <ComponentParts.ItemTrigger data-combo="block" {...parts.itemTrigger}>
        {#if item.icon}
          <span data-combo="leading"><span data-slot="icon" aria-hidden="true">{@render item.icon()}</span></span>
        {/if}
        <span data-combo="mid"><span>{item.label}</span></span>
        <span data-combo="trailing">
          <ComponentParts.ItemIndicator aria-hidden="true" {...parts.itemIndicator}>{#if indicator}{@render indicator()}{:else}<IconChevronDown />{/if}</ComponentParts.ItemIndicator>
        </span>
      </ComponentParts.ItemTrigger>
      <ComponentParts.ItemContent {...parts.itemContent}>{@render item.content()}</ComponentParts.ItemContent>
    </ComponentParts.Item>
  {/each}
</ComponentParts.Root>
