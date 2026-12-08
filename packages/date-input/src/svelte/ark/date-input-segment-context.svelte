<script module lang="ts">
  import type { Snippet } from 'svelte'
  import type { DateSegment } from '../../common/zag/date-input/index.ts'

  export interface DateInputSegmentContextProps {
    render: Snippet<[DateSegment]>
  }
</script>

<script lang="ts">
  import { useDateInputContext } from "./use-date-input-context.ts";
  import { useDateInputSegmentGroupPropsContext } from "./use-date-input-segment-group-props-context.ts";

  let { render }: DateInputSegmentContextProps = $props()

  const context = useDateInputContext()
  const segmentGroupProps = useDateInputSegmentGroupPropsContext()
</script>

{#each context().getSegments(segmentGroupProps()) as segment}
  {@render render(segment)}
{/each}
