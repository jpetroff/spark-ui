<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface StepsCompletedContentBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface StepsCompletedContentProps extends Assign<HTMLProps<'div'>, StepsCompletedContentBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useStepsContext } from "./use-steps-context.ts";

  let { ref = $bindable(null), ...props }: StepsCompletedContentProps = $props()

  const steps = useStepsContext()
  const mergedProps = $derived(mergeProps(steps().getContentProps({ index: steps().count }), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
