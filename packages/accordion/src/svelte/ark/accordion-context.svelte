<script module lang="ts">
  import type { Snippet } from 'svelte'

  export interface AccordionContextProps {
    render: Snippet<[UseAccordionContext]>
  }
</script>

<script lang="ts">
  import { useAccordionContext } from "./use-accordion-context.ts";
import { type UseAccordionContext } from "./use-accordion-context.ts";

  const { render }: AccordionContextProps = $props()

  const accordion = useAccordionContext()
</script>

{@render render(accordion)}
