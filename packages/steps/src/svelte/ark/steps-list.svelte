<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface StepsListBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface StepsListProps extends Assign<HTMLProps<'div'>, StepsListBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useStepsContext } from "./use-steps-context.ts";

  let { ref = $bindable(null), ...props }: StepsListProps = $props()

  const steps = useStepsContext()
  const mergedProps = $derived(mergeProps(steps().getListProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
