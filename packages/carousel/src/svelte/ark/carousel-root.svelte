<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseCarouselProps } from "./use-carousel.svelte.ts";

  export interface CarouselRootBaseProps extends UseCarouselProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface CarouselRootProps extends Assign<HTMLProps<'div'>, CarouselRootBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useCarousel } from "./use-carousel.svelte.ts";
  import { CarouselProvider } from "./use-carousel-context.ts";
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";

  let { ref = $bindable(null), page = $bindable(), ...props }: CarouselRootProps = $props()
  const providedId = $props.id()

  const [useCarouselProps, localProps] = $derived(
    createSplitProps<UseCarouselProps>()(props, [
      'allowMouseDrag',
      'autoplay',
      'autoSize',
      'defaultPage',
      'id',
      'ids',
      'inViewThreshold',
      'loop',
      'onAutoplayStatusChange',
      'onDragStatusChange',
      'onPageChange',
      'orientation',
      'padding',
      'page',
      'slideCount',
      'slidesPerMove',
      'slidesPerPage',
      'snapType',
      'spacing',
      'translations',
    ]),
  )

  const resolvedProps = $derived<UseCarouselProps>({
    ...useCarouselProps,
    id: useCarouselProps.id ?? providedId,
    page,
    onPageChange(details) {
      useCarouselProps.onPageChange?.(details)
      if (page !== undefined) page = details.page
    },
  })

  const carousel = useCarousel(() => resolvedProps)
  const mergedProps = $derived(mergeProps(carousel().getRootProps(), localProps))

  CarouselProvider(carousel)
</script>

<Ark as="div" bind:ref {...mergedProps} />
