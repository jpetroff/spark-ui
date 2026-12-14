<script module lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements'
  import type { ButtonVariant, ButtonSize } from '../common/variants.ts'

  export type ButtonProps = HTMLButtonAttributes & {
    /**
     * Visual style. `inline` fits inside other components (inputs, tags, list rows, running
     * text): it has no fill, its box is exactly one icon or one text line, and hover and press
     * only change the text or icon color, so it never changes the height of its host.
     */
    variant?: ButtonVariant
    /** Density of the button. Ignored by the `inline` variant, which follows its host. */
    size?: ButtonSize
    /**
     * Inline variant only: paint a hover and press plate behind the button. The plate extends
     * past the button by `--button-inline-inset` (default one space unit) without taking layout
     * space, so the host's internal layout is unchanged.
     */
    backdrop?: boolean
    ref?: HTMLButtonElement | null
  }
</script>

<script lang="ts">
  import { cn } from '@spark/utils/spark-utils.ts'
  import { baseClass, variants, sizeClass } from '../common/variants.ts'

  let {
    class: className,
    variant = 'default',
    size = 'default',
    backdrop = false,
    type = 'button',
    ref = $bindable(null),
    children,
    ...props
  }: ButtonProps = $props()
</script>

<button
  data-backdrop={backdrop ? '' : undefined}
  {...props}
  {type}
  bind:this={ref}
  data-slot="button"
  class={cn(baseClass, variants[variant], sizeClass(variant, size), className)}
>
  {@render children?.()}
</button>
