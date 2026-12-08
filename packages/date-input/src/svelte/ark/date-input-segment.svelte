<script module lang="ts">
  import type { SegmentProps } from '../../common/zag/date-input/index.ts'
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface DateInputSegmentBaseProps
    extends PolymorphicProps<'span'>, RefAttribute, Pick<SegmentProps, 'segment'> {}
  export interface DateInputSegmentProps extends Assign<HTMLProps<'span'>, DateInputSegmentBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useDateInputContext } from "./use-date-input-context.ts";
  import { useDateInputSegmentGroupPropsContext } from "./use-date-input-segment-group-props-context.ts";

  let { ref = $bindable(null), ...props }: DateInputSegmentProps = $props()

  const dateInput = useDateInputContext()
  const segmentGroupProps = useDateInputSegmentGroupPropsContext()
  const [segmentProps, localProps] = $derived(createSplitProps<Pick<SegmentProps, 'segment'>>()(props, ['segment']))
  const resolvedProps = $derived({ ...segmentProps, index: segmentGroupProps().index })
  const mergedProps = $derived(mergeProps(dateInput().getSegmentProps(resolvedProps), localProps))
</script>

<Ark as="span" bind:ref {...mergedProps}>{segmentProps.segment.text}</Ark>
