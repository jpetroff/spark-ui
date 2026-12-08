<script module lang="ts">
  import type { Snippet } from 'svelte'
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UsePinInputReturn } from "./use-pin-input.svelte.ts";

  interface RootProviderProps {
    value: UsePinInputReturn
  }

  export interface PinInputRootProviderBaseProps
    extends Assign<HTMLProps<'div'>, RootProviderProps>, PolymorphicProps<'div'>, RefAttribute {}
  export interface PinInputRootProviderProps extends PinInputRootProviderBaseProps {
    children?: Snippet
  }
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { PinInputProvider } from "./use-pin-input-context.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";

  let { ref = $bindable(null), value, ...props }: PinInputRootProviderProps = $props()

  PinInputProvider(() => value())
  const mergedProps = $derived(mergeProps(value().getRootProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
