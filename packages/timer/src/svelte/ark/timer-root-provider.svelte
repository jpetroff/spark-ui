<script lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { TimerProvider } from "./use-timer-context.ts";
  import type { UseTimerReturn } from "./use-timer.svelte.ts";

  interface RootProviderProps {
    value: UseTimerReturn
  }

  export interface TimerRootProviderBaseProps extends RootProviderProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface TimerRootProviderProps extends HTMLProps<'div'>, TimerRootProviderBaseProps {}

  let { ref = $bindable(null), value, ...props }: TimerRootProviderProps = $props()
  const mergedProps = $derived(mergeProps(value().getRootProps(), props))

  TimerProvider(() => value())
</script>

<Ark as="div" bind:ref {...mergedProps} />
