<script module lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  export type ListItemContentProps = HTMLAttributes<HTMLSpanElement> & { ref?: HTMLSpanElement | null }
</script>

<!-- Text column; takes the remaining inline space. -->
<script lang="ts">
  import { cn } from '@spark/utils/spark-utils.ts'
  import { classes } from '../common/anatomy.ts'

  let { class: className, ref = $bindable(null), children, ...props }: ListItemContentProps = $props()
</script>

<span {...props} bind:this={ref} class={cn(classes.content, className)}>{@render children?.()}</span>
