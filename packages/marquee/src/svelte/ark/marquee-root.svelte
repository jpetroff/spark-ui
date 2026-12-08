<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { Optional } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseMarqueeProps } from "./use-marquee.svelte.ts";

  export interface MarqueeRootBaseProps
    extends Optional<UseMarqueeProps, 'id'>, PolymorphicProps<'div'>, RefAttribute {}
  export interface MarqueeRootProps extends Assign<HTMLProps<'div'>, MarqueeRootBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { MarqueeProvider } from "./use-marquee-context.ts";
  import { useMarquee } from "./use-marquee.svelte.ts";

  let { ref = $bindable(null), paused = $bindable<boolean>(), ...props }: MarqueeRootProps = $props()
  const providedId = $props.id()

  const [useMarqueeProps, localProps] = $derived(
    createSplitProps<Optional<UseMarqueeProps, 'id'>>()(props, [
      'autoFill',
      'defaultPaused',
      'delay',
      'id',
      'ids',
      'loopCount',
      'onComplete',
      'onLoopComplete',
      'onPauseChange',
      'paused',
      'pauseOnInteraction',
      'reverse',
      'side',
      'spacing',
      'speed',
      'translations',
    ]),
  )

  const resolvedProps = $derived<UseMarqueeProps>({
    ...useMarqueeProps,
    id: useMarqueeProps.id ?? providedId,
    paused,
    onPauseChange(details) {
      useMarqueeProps.onPauseChange?.(details)
      if (paused !== undefined) paused = details.paused
    },
  })

  const marquee = useMarquee(() => resolvedProps)
  const mergedProps = $derived(mergeProps(marquee().getRootProps(), localProps))

  MarqueeProvider(marquee)
</script>

<Ark as="div" bind:ref {...mergedProps} />
