<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface StepsSeparatorBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface StepsSeparatorProps extends Assign<HTMLProps<'div'>, StepsSeparatorBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useStepsContext } from "./use-steps-context.ts";
  import { useStepsItemPropsContext } from "./use-steps-item-props-context.ts";

  let { ref = $bindable(null), ...props }: StepsSeparatorProps = $props()

  const steps = useStepsContext()
  const itemProps = useStepsItemPropsContext()
  const mergedProps = $derived(mergeProps(steps().getSeparatorProps(itemProps()), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
