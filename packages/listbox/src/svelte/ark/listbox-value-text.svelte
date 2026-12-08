<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";

  export interface ListboxValueTextBaseProps extends PolymorphicProps<'span'> {
    /**
     * Text to display when no value is selected.
     */
    placeholder?: string
  }
  export interface ListboxValueTextProps extends Assign<HTMLProps<'span'>, ListboxValueTextBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useListboxContext } from "./use-listbox-context.ts";

  const { children, placeholder, ...localProps }: ListboxValueTextProps = $props()

  const listbox = useListboxContext()
  const mergedProps = $derived(mergeProps(listbox().getValueTextProps(), localProps))
</script>

<Ark as="span" {...mergedProps}>
  {#if children}
    {@render children()}
  {:else}
    {listbox().valueAsString || placeholder}
  {/if}
</Ark>
