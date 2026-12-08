<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { StepsProps } from '../svelte.ts'
  import { Steps as ComponentParts } from './ark/index.ts'

  let { items, completed, prevLabel, nextLabel, parts = {} }: StepsProps = $props()
</script>

<ComponentParts.Root {...parts.root} count={items.length}>
  <ComponentParts.List {...parts.list}>
    {#each items as item, index (index)}
      <ComponentParts.Item {...parts.item} {index}>
        <ComponentParts.Trigger {...parts.trigger}>
          <ComponentParts.Indicator {...parts.indicator}>{index + 1}</ComponentParts.Indicator>
          <span data-slot="label">
            <span data-slot="title">{item.title}</span>
            {#if item.description}<span data-slot="description">{item.description}</span>{/if}
          </span>
        </ComponentParts.Trigger>
        {#if index < items.length - 1}
          <ComponentParts.Separator {...parts.separator} />
        {/if}
      </ComponentParts.Item>
    {/each}
  </ComponentParts.List>
  {#each items as item, index (index)}
    <ComponentParts.Content {...parts.content} {index}>{@render item.content()}</ComponentParts.Content>
  {/each}
  {#if completed}<ComponentParts.CompletedContent {...parts.completedContent}>{@render completed()}</ComponentParts.CompletedContent>{/if}
  <div data-scope="steps" data-part="actions">
    <ComponentParts.PrevTrigger {...parts.prevTrigger}>{#if prevLabel}{@render prevLabel()}{:else}Back{/if}</ComponentParts.PrevTrigger>
    <ComponentParts.NextTrigger {...parts.nextTrigger}>{#if nextLabel}{@render nextLabel()}{:else}Next{/if}</ComponentParts.NextTrigger>
  </div>
</ComponentParts.Root>
