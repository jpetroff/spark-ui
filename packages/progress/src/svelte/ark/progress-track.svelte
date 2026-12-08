<script module lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface ProgressTrackBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface ProgressTrackProps extends HTMLProps<'div'>, ProgressTrackBaseProps {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useProgressContext } from "./use-progress-context.ts";

  let { ref = $bindable(null), ...props }: ProgressTrackProps = $props()
  const progress = useProgressContext()
  const mergedProps = $derived(mergeProps(progress().getTrackProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
