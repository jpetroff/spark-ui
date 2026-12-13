<script module lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  export type ListItemRootProps = HTMLAttributes<HTMLSpanElement> & { ref?: HTMLSpanElement | null }
</script>

<!-- Row container. Spreads every prop, so an Ark Item can merge its props onto it with asChild. -->
<script lang="ts">
  import { cn } from '@spark/utils/spark-utils.ts'
  import { classes } from '../common/anatomy.ts'

  let { class: className, ref = $bindable(null), children, ...props }: ListItemRootProps = $props()
</script>

<span {...props} bind:this={ref} class={cn(classes.root, className)}>{@render children?.()}</span>
