<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseAccordionProps } from "./use-accordion.svelte.ts";

  export interface AccordionRootBaseProps
    extends UseAccordionProps, RenderStrategyProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface AccordionRootProps extends Assign<HTMLProps<'div'>, AccordionRootBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { RenderStrategyPropsProvider } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
import { splitRenderStrategyProps } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
import { type RenderStrategyProps } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { AccordionProvider } from "./use-accordion-context.ts";
  import { useAccordion } from "./use-accordion.svelte.ts";

  let { ref = $bindable(null), value = $bindable(), ...props }: AccordionRootProps = $props()
  const providedId = $props.id()

  const [renderStrategyProps, accordionProps] = $derived(splitRenderStrategyProps(props))
  const [useAccordionProps, localProps] = $derived(
    createSplitProps<UseAccordionProps>()(accordionProps, [
      'collapsible',
      'defaultValue',
      'disabled',
      'id',
      'ids',
      'multiple',
      'onFocusChange',
      'onValueChange',
      'orientation',
      'value',
    ]),
  )

  const resolvedProps = $derived<UseAccordionProps>({
    ...useAccordionProps,
    id: useAccordionProps.id ?? providedId,
    value,
    onValueChange(details) {
      useAccordionProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
  })

  const accordion = useAccordion(() => resolvedProps)
  const mergedProps = $derived(mergeProps(accordion().getRootProps(), localProps))

  RenderStrategyPropsProvider(() => renderStrategyProps)
  AccordionProvider(accordion)
</script>

<Ark as="div" bind:ref {...mergedProps} />
