<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface CarouselProgressTextBaseProps extends PolymorphicProps<'span'>, RefAttribute {}
  export interface CarouselProgressTextProps extends Assign<HTMLProps<'span'>, CarouselProgressTextBaseProps> {}
</script>

<script lang="ts">
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { carouselAnatomy } from "./carousel.anatomy.ts";
  import { useCarouselContext } from "./use-carousel-context.ts";

  const parts = carouselAnatomy.build()

  let { ref = $bindable(null), children, ...props }: CarouselProgressTextProps = $props()

  const carousel = useCarouselContext()

  const progressText = $derived(() => {
    const currentPage = carousel().page + 1
    const totalPages = carousel().pageSnapPoints.length
    return `${currentPage} / ${totalPages}`
  })
</script>

<Ark as="span" bind:ref {...parts.progressText.attrs} {...props}>
  {#if children}
    {@render children()}
  {:else}
    {progressText()}
  {/if}
</Ark>
