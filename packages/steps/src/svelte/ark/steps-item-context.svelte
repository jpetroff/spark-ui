<script lang="ts" module>
  import type { Snippet } from 'svelte'
  import type { UseStepsItemContext } from "./use-steps-item-context.ts";

  export interface StepsItemContextProps {
    render: Snippet<[UseStepsItemContext]>
  }
</script>

<script lang="ts">
  import { useStepsItemContext } from "./use-steps-item-context.ts";

  let { render }: StepsItemContextProps = $props()

  const context = useStepsItemContext()
</script>

{@render render(context)}
