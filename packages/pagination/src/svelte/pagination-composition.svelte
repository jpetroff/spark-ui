<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { PaginationProps } from '../svelte.ts'
  import { Pagination as ComponentParts } from './ark/index.ts'

  let { label = 'Pagination', prevLabel = 'Previous page', nextLabel = 'Next page', prevIcon, nextIcon, ellipsisIcon, parts = {} }: PaginationProps = $props()
</script>

<ComponentParts.Root aria-label={label} {...parts.root}>
  <ComponentParts.PrevTrigger aria-label={prevLabel} {...parts.prevTrigger}>
    <span data-slot="icon" aria-hidden="true">{#if prevIcon}{@render prevIcon()}{:else}‹{/if}</span>
  </ComponentParts.PrevTrigger>
  <ComponentParts.Context>
    {#snippet render(pagination)}
      {#each pagination().pages as page, index (index)}
        {#if page.type === 'page'}
          <ComponentParts.Item {...parts.item} type="page" value={page.value}>{page.value}</ComponentParts.Item>
        {:else}
          <ComponentParts.Ellipsis {...parts.ellipsis} {index}><span data-slot="icon" aria-hidden="true">{#if ellipsisIcon}{@render ellipsisIcon()}{:else}…{/if}</span></ComponentParts.Ellipsis>
        {/if}
      {/each}
    {/snippet}
  </ComponentParts.Context>
  <ComponentParts.NextTrigger aria-label={nextLabel} {...parts.nextTrigger}>
    <span data-slot="icon" aria-hidden="true">{#if nextIcon}{@render nextIcon()}{:else}›{/if}</span>
  </ComponentParts.NextTrigger>
</ComponentParts.Root>
