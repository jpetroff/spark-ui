<script lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { Optional } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { mergeProps, reflect } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { TimerProvider } from "./use-timer-context.ts";
  import type { UseTimerProps } from "./use-timer.svelte.ts";
  import { useTimer } from "./use-timer.svelte.ts";

  export interface TimerRootBaseProps extends Optional<UseTimerProps, 'id'>, PolymorphicProps<'div'>, RefAttribute {}
  export interface TimerRootProps extends Assign<HTMLProps<'div'>, TimerRootBaseProps> {}

  let { ref = $bindable(null), ...props }: TimerRootProps = $props()
  const providedId = $props.id()

  const [useTimerProps, localProps] = $derived(
    createSplitProps<Optional<UseTimerProps, 'id'>>()(props, [
      'id',
      'ids',
      'autoStart',
      'interval',
      'countdown',
      'startMs',
      'targetMs',
      'translations',
      'onComplete',
      'onTick',
    ]),
  )

  const resolvedProps = $derived({
    ...useTimerProps,
    id: useTimerProps.id ?? providedId,
  })

  const timer = useTimer(reflect(() => resolvedProps))
  const mergedProps = $derived(mergeProps(timer().getRootProps(), localProps))

  TimerProvider(timer)
</script>

<Ark as="div" bind:ref {...mergedProps} />
