<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseProgressReturn } from "./use-progress.svelte.ts";

  interface RootProviderProps {
    value: UseProgressReturn
  }

  export interface ProgressRootProviderBaseProps extends RootProviderProps, RefAttribute {}
  export interface ProgressRootProviderProps extends Assign<HTMLProps<'div'>, ProgressRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { ProgressProvider } from "./use-progress-context.ts";

  let { ref = $bindable(null), value: progress, ...localProps }: ProgressRootProviderProps = $props()
  const mergedProps = $derived(mergeProps(progress().getRootProps(), localProps))

  ProgressProvider(() => progress())
</script>

<Ark as="div" bind:ref {...mergedProps} />
