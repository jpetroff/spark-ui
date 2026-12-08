<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface ClipboardValueTextBaseProps extends PolymorphicProps<'span'>, RefAttribute {}
  export interface ClipboardValueTextProps extends Assign<HTMLProps<'span'>, ClipboardValueTextBaseProps> {}
</script>

<script lang="ts">
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useClipboardContext } from "./use-clipboard-context.ts";

  let { ref = $bindable(null), children, ...props }: ClipboardValueTextProps = $props()

  const clipboard = useClipboardContext()
</script>

<Ark as="span" bind:ref {...props}>
  {#if children}
    {@render children()}
  {:else}
    {clipboard().value}
  {/if}
</Ark>
