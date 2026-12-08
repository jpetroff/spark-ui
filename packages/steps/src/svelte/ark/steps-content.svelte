<script module lang="ts">
  import type { ItemProps } from '../../common/zag/steps/index.ts'
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface StepsContentBaseProps extends ItemProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface StepsContentProps extends Assign<HTMLProps<'div'>, StepsContentBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useStepsContext } from "./use-steps-context.ts";

  let { ref = $bindable(null), ...props }: StepsContentProps = $props()
  const [itemProps, localProps] = $derived(createSplitProps<ItemProps>()(props, ['index']))

  const steps = useStepsContext()
  const mergedProps = $derived(mergeProps(steps().getContentProps(itemProps), localProps))
</script>

<Ark as="div" bind:ref {...mergedProps} />
