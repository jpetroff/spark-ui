<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseClipboardReturn } from "./use-clipboard.svelte.ts";

  export interface ClipboardRootProviderBaseProps extends PolymorphicProps<'div'>, RefAttribute {
    value: UseClipboardReturn
  }
  export interface ClipboardRootProviderProps extends Assign<HTMLProps<'div'>, ClipboardRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { ClipboardProvider } from "./use-clipboard-context.ts";

  let { ref = $bindable(null), value, ...props }: ClipboardRootProviderProps = $props()

  const mergedProps = $derived(mergeProps(value().getRootProps(), props))

  ClipboardProvider(() => value())
</script>

<Ark as="div" bind:ref {...mergedProps} />
