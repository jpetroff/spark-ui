<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { ItemProps } from '../../common/zag/rating-group/index.ts'

  export interface RatingGroupItemBaseProps extends ItemProps, PolymorphicProps<'span'>, RefAttribute {}
  export interface RatingGroupItemProps extends Assign<HTMLProps<'span'>, RatingGroupItemBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { useFieldContext } from "@spark/field/svelte/ark/use-field-context.ts";
  import { useRatingGroupContext } from "./use-rating-group-context.ts";
  import { RatingGroupItemProvider } from "./use-rating-group-item-context.ts";

  let { ref = $bindable(null), ...props }: RatingGroupItemProps = $props()
  const ratingGroup = useRatingGroupContext()
  const field = useFieldContext()
  const [itemProps, localProps] = $derived(createSplitProps<ItemProps>()(props, ['index']))

  const itemState = $derived(ratingGroup().getItemState(itemProps))
  const mergedProps = $derived(mergeProps(ratingGroup().getItemProps(itemProps), localProps))

  RatingGroupItemProvider(() => itemState)
</script>

<Ark as="span" bind:ref aria-describedby={field?.()?.ariaDescribedby} {...mergedProps} />
