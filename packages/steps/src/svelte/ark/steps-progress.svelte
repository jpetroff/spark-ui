<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface StepsProgressBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface StepsProgressProps extends Assign<HTMLProps<'div'>, StepsProgressBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useStepsContext } from "./use-steps-context.ts";

  let { ref = $bindable(null), ...props }: StepsProgressProps = $props()

  const steps = useStepsContext()
  const mergedProps = $derived(mergeProps(steps().getProgressProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
