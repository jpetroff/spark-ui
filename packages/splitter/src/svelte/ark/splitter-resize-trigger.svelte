<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { ResizeTriggerProps } from '../../common/zag/splitter/index.ts'

  export interface SplitterResizeTriggerBaseProps
    extends ResizeTriggerProps, PolymorphicProps<'button'>, RefAttribute {}
  export interface SplitterResizeTriggerProps extends Assign<HTMLProps<'button'>, SplitterResizeTriggerBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useSplitterContext } from "./use-splitter-context.ts";
  import { SplitterResizeTriggerPropsProvider } from "./use-splitter-resize-trigger-props-context.ts";

  let { ref = $bindable(null), ...props }: SplitterResizeTriggerProps = $props()

  const [triggerProps, localProps] = $derived(createSplitProps<ResizeTriggerProps>()(props, ['disabled', 'id']))

  const splitter = useSplitterContext()
  const mergedProps = $derived(mergeProps(splitter().getResizeTriggerProps(triggerProps), localProps))

  SplitterResizeTriggerPropsProvider(() => triggerProps)
</script>

<Ark as="button" bind:ref {...mergedProps} />
