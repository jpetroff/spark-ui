<script module lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  export type ButtonIconProps = HTMLAttributes<HTMLSpanElement> & { ref?: HTMLSpanElement | null }
</script>

<!-- Icon slot: one icon, sized by --button-icon-size. Decorative; name icon-only buttons with aria-label. -->
<script lang="ts">
  import { cn } from '@spark/utils/spark-utils.ts'
  import { classes } from '../common/variants.ts'

  let { class: className, ref = $bindable(null), children, ...props }: ButtonIconProps = $props()
</script>

<span aria-hidden="true" {...props} bind:this={ref} data-slot="icon" class={cn(classes.icon, className)}
  >{@render children?.()}</span
>
