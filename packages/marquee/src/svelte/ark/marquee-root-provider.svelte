<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseMarqueeReturn } from "./use-marquee.svelte.ts";

  interface RootProviderProps {
    value: UseMarqueeReturn
  }

  export interface MarqueeRootProviderBaseProps extends RootProviderProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface MarqueeRootProviderProps extends Assign<HTMLProps<'div'>, MarqueeRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { MarqueeProvider } from "./use-marquee-context.ts";

  let { ref = $bindable(null), value, ...props }: MarqueeRootProviderProps = $props()
  const mergedProps = $derived(mergeProps(value().getRootProps(), props))

  MarqueeProvider(() => value())
</script>

<Ark as="div" bind:ref {...mergedProps} />
