<script module lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface ProgressValueTextBaseProps extends PolymorphicProps<'span'>, RefAttribute {}
  export interface ProgressValueTextProps extends HTMLProps<'span'>, ProgressValueTextBaseProps {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useProgressContext } from "./use-progress-context.ts";

  let { ref = $bindable(null), children, ...rest }: ProgressValueTextProps = $props()
  const progress = useProgressContext()
  const mergedProps = $derived(mergeProps(progress().getValueTextProps(), rest))
</script>

<Ark as="span" bind:ref {...mergedProps}>
  {#if children}
    {@render children()}
  {:else}
    {progress().percentAsString}
  {/if}
</Ark>
