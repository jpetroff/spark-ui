<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface AccordionItemContentBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface AccordionItemContentProps extends Assign<HTMLProps<'div'>, AccordionItemContentBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { omit } from '@spark/shared/common/zag/utils/index.ts'
  import { default as CollapsibleContent } from "@spark/collapsible/svelte/ark/collapsible-content.svelte";
  import { useAccordionContext } from "./use-accordion-context.ts";
  import { useAccordionItemPropsContext } from "./use-accordion-item-props-context.ts";

  let { ref = $bindable(null), ...props }: AccordionItemContentProps = $props()

  const accordion = useAccordionContext()
  const itemProps = useAccordionItemPropsContext()

  const contentProps = $derived(accordion().getItemContentProps(itemProps()))
  const itemContentProps = $derived(omit(contentProps, ['hidden', 'data-state']))

  const mergedProps = $derived(mergeProps(itemContentProps, props))
</script>

<CollapsibleContent bind:ref {...mergedProps} />
