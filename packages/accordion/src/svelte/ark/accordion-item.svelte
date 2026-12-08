<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { ItemProps } from '../../common/zag/accordion/index.ts'

  export interface AccordionItemBaseProps extends ItemProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface AccordionItemProps extends Assign<HTMLProps<'div'>, AccordionItemBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { useRenderStrategyPropsContext } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as CollapsibleRoot } from "@spark/collapsible/svelte/ark/collapsible-root.svelte";
  import { useAccordionContext } from "./use-accordion-context.ts";
  import { AccordionItemProvider } from "./use-accordion-item-context.ts";
  import { AccordionItemPropsProvider } from "./use-accordion-item-props-context.ts";

  let { ref = $bindable(null), ...props }: AccordionItemProps = $props()
  const [itemProps, localProps] = $derived(createSplitProps<ItemProps>()(props, ['value', 'disabled']))

  const accordion = useAccordionContext()
  const renderStrategy = useRenderStrategyPropsContext()

  const itemState = $derived(accordion().getItemState(itemProps))
  const mergedProps = $derived(mergeProps(accordion().getItemProps(itemProps), localProps))

  const itemContentProps = $derived(accordion().getItemContentProps(itemProps))

  AccordionItemPropsProvider(() => itemProps)
  AccordionItemProvider(() => itemState)
</script>

<CollapsibleRoot
  bind:ref
  open={itemState.expanded}
  ids={{ content: itemContentProps.id ?? undefined }}
  {...renderStrategy()}
  {...mergedProps}
/>
