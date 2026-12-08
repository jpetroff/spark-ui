<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface SplitterResizeTriggerIndicatorBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface SplitterResizeTriggerIndicatorProps extends Assign<
    HTMLProps<'div'>,
    SplitterResizeTriggerIndicatorBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useSplitterContext } from "./use-splitter-context.ts";
  import { useSplitterResizeTriggerPropsContext } from "./use-splitter-resize-trigger-props-context.ts";

  let { ref = $bindable(null), ...props }: SplitterResizeTriggerIndicatorProps = $props()

  const splitter = useSplitterContext()
  const triggerProps = useSplitterResizeTriggerPropsContext()
  const mergedProps = $derived(mergeProps(splitter().getResizeTriggerIndicator(triggerProps()), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
