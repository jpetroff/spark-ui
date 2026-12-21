<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cn } from '@spark/utils/spark-utils.ts'

  type Props = HTMLAttributes<HTMLDivElement> & { ref?: HTMLDivElement | null }
  let { children, class: className, ref = $bindable(null), ...props }: Props = $props()
</script>

<div data-tag="root" {...props} bind:this={ref} class={cn('spark-tag', className)}>
  {@render children?.()}
</div>
