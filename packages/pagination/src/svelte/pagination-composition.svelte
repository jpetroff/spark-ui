<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconChevronLeft from '@tabler/icons-svelte-runes/icons/chevron-left'
  import IconChevronRight from '@tabler/icons-svelte-runes/icons/chevron-right'
  import IconDots from '@tabler/icons-svelte-runes/icons/dots'
  import type { PaginationProps } from '../svelte.ts'
  import { Pagination as ComponentParts } from './ark/index.ts'
  import { Button } from '@spark/button/svelte.ts'

  let { label = 'Pagination', prevLabel = 'Previous page', nextLabel = 'Next page', prevIcon, nextIcon, ellipsisIcon, parts = {} }: PaginationProps = $props()
</script>

<ComponentParts.Root aria-label={label} {...parts.root}>
  <ComponentParts.PrevTrigger aria-label={prevLabel} {...parts.prevTrigger}>
    {#snippet asChild(props)}
      <Button variant="ghost" {...props()}>
        {#snippet icon()}{#if prevIcon}{@render prevIcon()}{:else}<IconChevronLeft />{/if}{/snippet}
      </Button>
    {/snippet}
  </ComponentParts.PrevTrigger>
  <ComponentParts.Context>
    {#snippet render(pagination)}
      {#each pagination().pages as page, index (index)}
        {#if page.type === 'page'}
          <ComponentParts.Item {...parts.item} type="page" value={page.value}>
            {#snippet asChild(props)}<Button variant="ghost" {...props()}>{page.value}</Button>{/snippet}
          </ComponentParts.Item>
        {:else}
          <ComponentParts.Ellipsis {...parts.ellipsis} {index}><span data-slot="icon" aria-hidden="true">{#if ellipsisIcon}{@render ellipsisIcon()}{:else}<IconDots />{/if}</span></ComponentParts.Ellipsis>
        {/if}
      {/each}
    {/snippet}
  </ComponentParts.Context>
  <ComponentParts.NextTrigger aria-label={nextLabel} {...parts.nextTrigger}>
    {#snippet asChild(props)}
      <Button variant="ghost" {...props()}>
        {#snippet icon()}{#if nextIcon}{@render nextIcon()}{:else}<IconChevronRight />{/if}{/snippet}
      </Button>
    {/snippet}
  </ComponentParts.NextTrigger>
</ComponentParts.Root>
