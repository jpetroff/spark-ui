<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconChevronLeft from '@tabler/icons-svelte-runes/icons/chevron-left'
  import IconChevronRight from '@tabler/icons-svelte-runes/icons/chevron-right'
  import type { CarouselProps } from '../svelte.ts'
  import { Carousel as ComponentParts } from './ark/index.ts'

  let { slides, prevLabel = 'Previous slide', nextLabel = 'Next slide', prevIcon, nextIcon, parts = {} }: CarouselProps = $props()
</script>

<ComponentParts.Root {...parts.root} slideCount={slides.length}>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.PrevTrigger aria-label={prevLabel} {...parts.prevTrigger}><span data-slot="icon" aria-hidden="true">{#if prevIcon}{@render prevIcon()}{:else}<IconChevronLeft />{/if}</span></ComponentParts.PrevTrigger>
    <ComponentParts.ItemGroup {...parts.itemGroup}>
      {#each slides as slide, index (index)}
        <ComponentParts.Item {...parts.item} {index}>{@render slide()}</ComponentParts.Item>
      {/each}
    </ComponentParts.ItemGroup>
    <ComponentParts.NextTrigger aria-label={nextLabel} {...parts.nextTrigger}><span data-slot="icon" aria-hidden="true">{#if nextIcon}{@render nextIcon()}{:else}<IconChevronRight />{/if}</span></ComponentParts.NextTrigger>
  </ComponentParts.Control>
  <ComponentParts.IndicatorGroup {...parts.indicatorGroup}>
    <ComponentParts.Context>
      {#snippet render(carousel)}
        {#each carousel().pageSnapPoints as _, index (index)}<ComponentParts.Indicator {...parts.indicator} {index} />{/each}
      {/snippet}
    </ComponentParts.Context>
  </ComponentParts.IndicatorGroup>
</ComponentParts.Root>
