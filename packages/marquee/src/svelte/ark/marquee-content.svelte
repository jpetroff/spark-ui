<script module lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { Snippet } from 'svelte'

  export interface MarqueeContentBaseProps extends PolymorphicProps<'div'>, RefAttribute {
    children?: Snippet
  }
  export interface MarqueeContentProps extends HTMLProps<'div'>, MarqueeContentBaseProps {}
</script>

<script lang="ts">
  import { useMarqueeContext } from "./use-marquee-context.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";

  let { ref = $bindable(null), children, ...props }: MarqueeContentProps = $props()

  const marquee = useMarqueeContext()
</script>

{#each Array.from({ length: marquee().contentCount }) as _, index (index)}
  {@const mergedProps = mergeProps(marquee().getContentProps({ index }), props)}
  {#if index === 0}
    <Ark as="div" bind:ref {...mergedProps}>
      {#if children}
        {@render children()}
      {/if}
    </Ark>
  {:else}
    <Ark as="div" {...mergedProps}>
      {#if children}
        {@render children()}
      {/if}
    </Ark>
  {/if}
{/each}
