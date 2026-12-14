<script module lang="ts">
  import type { SegmentGroupProps } from '../../common/zag/date-input/index.ts'
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface DateInputSegmentGroupBaseProps extends PolymorphicProps<'div'>, RefAttribute, SegmentGroupProps {}
  export interface DateInputSegmentGroupProps extends Assign<HTMLProps<'div'>, DateInputSegmentGroupBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useFieldContext } from "@spark/field/svelte/ark/use-field-context.ts";
  import { useDateInputContext } from "./use-date-input-context.ts";
  import { DateInputSegmentGroupPropsProvider } from "./use-date-input-segment-group-props-context.ts";

  let { ref = $bindable(null), ...props }: DateInputSegmentGroupProps = $props()
  const dateInput = useDateInputContext()
  // spark: field binding. A surrounding Field's helper and error text describe this part.
  const field = useFieldContext()
  const [segmentGroupProps, localProps] = $derived(createSplitProps<SegmentGroupProps>()(props, ['index']))
  const mergedProps = $derived(mergeProps({ 'aria-describedby': field?.()?.ariaDescribedby }, dateInput().getSegmentGroupProps(segmentGroupProps), localProps))

  DateInputSegmentGroupPropsProvider(() => segmentGroupProps)
</script>

<Ark as="div" bind:ref {...mergedProps} />
