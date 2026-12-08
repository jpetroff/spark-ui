<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { Snippet } from 'svelte'

  export interface CarouselAutoplayIndicatorBaseProps extends PolymorphicProps<'span'>, RefAttribute {
    /**
     * The fallback snippet to render when autoplay is paused.
     */
    fallback?: Snippet
  }
  export interface CarouselAutoplayIndicatorProps extends Assign<
    HTMLProps<'span'>,
    CarouselAutoplayIndicatorBaseProps
  > {
    children?: Snippet
  }
</script>

<script lang="ts">
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { carouselAnatomy } from "./carousel.anatomy.ts";
  import { useCarouselContext } from "./use-carousel-context.ts";

  const parts = carouselAnatomy.build()

  let { ref = $bindable(null), children, fallback, ...props }: CarouselAutoplayIndicatorProps = $props()

  const carousel = useCarouselContext()
</script>

<Ark as="span" bind:ref {...parts.autoplayIndicator.attrs} {...props}>
  {#if carousel().isPlaying}
    {@render children?.()}
  {:else}
    {@render fallback?.()}
  {/if}
</Ark>
