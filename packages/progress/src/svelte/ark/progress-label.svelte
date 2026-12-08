<script module lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface ProgressLabelBaseProps extends PolymorphicProps<'span'>, RefAttribute {}
  export interface ProgressLabelProps extends HTMLProps<'span'>, ProgressLabelBaseProps {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useProgressContext } from "./use-progress-context.ts";

  let { ref = $bindable(null), ...props }: ProgressLabelProps = $props()
  const progress = useProgressContext()
  const mergedProps = $derived(mergeProps(progress().getLabelProps(), props))
</script>

<Ark as="span" bind:ref {...mergedProps} />
