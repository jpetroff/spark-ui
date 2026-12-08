<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface TocListBaseProps extends PolymorphicProps<'ul'>, RefAttribute {}
  export interface TocListProps extends Assign<HTMLProps<'ul'>, TocListBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useTocContext } from "./use-toc-context.ts";

  let { ref = $bindable(null), ...props }: TocListProps = $props()
  const toc = useTocContext()
  const mergedProps = $derived(mergeProps(toc().getListProps(), props))
</script>

<Ark as="ul" bind:ref {...mergedProps} />
