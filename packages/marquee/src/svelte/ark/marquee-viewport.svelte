<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface MarqueeViewportBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface MarqueeViewportProps extends Assign<HTMLProps<'div'>, MarqueeViewportBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useMarqueeContext } from "./use-marquee-context.ts";

  let { ref = $bindable(null), ...props }: MarqueeViewportProps = $props()

  const marquee = useMarqueeContext()
  const mergedProps = $derived(mergeProps(marquee().getViewportProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
