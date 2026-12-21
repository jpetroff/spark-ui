<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cn } from '@spark/utils/spark-utils.ts'

  type Props = HTMLAttributes<HTMLSpanElement> & { ref?: HTMLSpanElement | null }
  let { children, class: className, ref = $bindable(null), ...props }: Props = $props()
</script>

<span data-tag="text" {...props} bind:this={ref} class={cn('spark-tag-text', className)}>
  {@render children?.()}
</span>
