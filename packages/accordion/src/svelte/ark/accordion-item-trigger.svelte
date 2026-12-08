<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface AccordionItemTriggerBaseProps extends PolymorphicProps<'button'>, RefAttribute {}
  export interface AccordionItemTriggerProps extends Assign<HTMLProps<'button'>, AccordionItemTriggerBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { useCollapsibleContext } from "@spark/collapsible/svelte/ark/use-collapsible-context.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useAccordionContext } from "./use-accordion-context.ts";
  import { useAccordionItemPropsContext } from "./use-accordion-item-props-context.ts";

  let { ref = $bindable(null), ...props }: AccordionItemTriggerProps = $props()

  const accordion = useAccordionContext()
  const itemProps = useAccordionItemPropsContext()

  const collapsible = useCollapsibleContext()
  const triggerProps = $derived(accordion().getItemTriggerProps(itemProps()))

  const mergedProps = $derived(
    mergeProps(
      {
        ...triggerProps,
        'aria-controls': collapsible().isUnmounted ? undefined : triggerProps['aria-controls'],
      },
      props,
    ),
  )
</script>

<Ark bind:ref as="button" {...mergedProps} />
