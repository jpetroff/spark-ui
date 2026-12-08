<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface RatingGroupControlBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface RatingGroupControlProps extends Assign<HTMLProps<'div'>, RatingGroupControlBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useFieldContext } from "@spark/field/svelte/ark/use-field-context.ts";
  import { useRatingGroupContext } from "./use-rating-group-context.ts";

  let { ref = $bindable(null), ...props }: RatingGroupControlProps = $props()
  const ratingGroup = useRatingGroupContext()
  const field = useFieldContext()
  const mergedProps = $derived(mergeProps(ratingGroup().getControlProps(), props))
</script>

<Ark as="div" bind:ref aria-describedby={field?.()?.ariaDescribedby} {...mergedProps} />
