<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseAccordionReturn } from "./use-accordion.svelte.ts";

  export interface AccordionRootProviderBaseProps extends PolymorphicProps<'div'>, RenderStrategyProps, RefAttribute {
    value: UseAccordionReturn
  }
  export interface AccordionRootProviderProps extends Assign<HTMLProps<'div'>, AccordionRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { type RenderStrategyProps } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
import { RenderStrategyPropsProvider } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
import { splitRenderStrategyProps } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { AccordionProvider } from "./use-accordion-context.ts";

  let { ref = $bindable(null), value, ...props }: AccordionRootProviderProps = $props()

  const [renderStrategyProps, localProps] = $derived(splitRenderStrategyProps(props))
  const mergedProps = $derived(mergeProps(value().getRootProps(), localProps))

  AccordionProvider(() => value())
  RenderStrategyPropsProvider(() => renderStrategyProps)
</script>

<Ark bind:ref as="div" {...mergedProps} />
