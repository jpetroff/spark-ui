<script module lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  export type InputControlProps = HTMLAttributes<HTMLDivElement> & { ref?: HTMLDivElement | null }
</script>

<!--
  Visual box around a native input, textarea or select and its icons. It draws the border, hover,
  invalid, disabled and :focus-within ring. Clicking the box or an icon focuses the native control.
-->
<script lang="ts">
  import { cn } from '@spark/utils/spark-utils.ts'

  let { class: className, ref = $bindable(null), onmousedown, children, ...props }: InputControlProps = $props()

  // Icons ignore pointer events, so clicks on them and on the padding land on the box.
  function focusControl(event: MouseEvent & { currentTarget: EventTarget & HTMLDivElement }) {
    onmousedown?.(event)
    if (event.defaultPrevented || event.target !== event.currentTarget) return
    const control = event.currentTarget.querySelector<HTMLElement>('input, textarea, select')
    if (!control || control.matches(':disabled')) return
    event.preventDefault()
    control.focus()
  }
</script>

<div
  data-scope="input"
  data-part="control"
  {...props}
  bind:this={ref}
  class={cn('spark-input-control', className)}
  onmousedown={focusControl}
>
  {@render children?.()}
</div>
