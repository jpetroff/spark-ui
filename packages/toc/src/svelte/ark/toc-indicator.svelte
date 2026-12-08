<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface TocIndicatorBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface TocIndicatorProps extends Assign<HTMLProps<'div'>, TocIndicatorBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useTocContext } from "./use-toc-context.ts";

  let { ref = $bindable(null), ...props }: TocIndicatorProps = $props()
  const toc = useTocContext()
  const mergedProps = $derived(mergeProps(toc().getIndicatorProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
