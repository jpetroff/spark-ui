<script lang="ts">
  import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
  import type { StepAction } from '../../common/zag/tour/index.ts'
  import type { Snippet } from 'svelte'
  import { useTourContext } from "./use-tour-context.ts";

  export interface TourActionsProps {
    children: Snippet<[Accessor<StepAction[]>]>
  }

  const { children }: TourActionsProps = $props()

  const tour = useTourContext()
  const actions = $derived(tour().step?.actions ?? [])
</script>

{@render children(() => actions)}
