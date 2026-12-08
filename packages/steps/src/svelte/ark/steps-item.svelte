<script module lang="ts">
  import type { ItemProps } from '../../common/zag/steps/index.ts'
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface StepsItemBaseProps extends ItemProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface StepsItemProps extends Assign<HTMLProps<'div'>, StepsItemBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useStepsContext } from "./use-steps-context.ts";
  import { StepsItemProvider } from "./use-steps-item-context.ts";
  import { StepsItemPropsProvider } from "./use-steps-item-props-context.ts";

  let { ref = $bindable(null), ...props }: StepsItemProps = $props()
  const [itemProps, localProps] = $derived(createSplitProps<ItemProps>()(props, ['index']))

  const steps = useStepsContext()
  const itemState = $derived(steps().getItemState(itemProps))
  const mergedProps = $derived(mergeProps(steps().getItemProps(itemProps), localProps))

  StepsItemPropsProvider(() => itemProps)
  StepsItemProvider(() => itemState)
</script>

<Ark as="div" bind:ref {...mergedProps} />
