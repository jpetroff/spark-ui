<!-- <pin part="icon" side="bottom">Leading icon</pin>, inside <preview> -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import Problem from './Problem.svelte'
  import { getPinRegistry, type Side } from '../lib/pins'

  let { attributes = {}, children }: { attributes?: Record<string, string>; children: Snippet } =
    $props()

  const add = getPinRegistry()

  $effect(() => {
    const { part, target, side = 'top' } = attributes
    return add?.({
      target: target ?? `[data-part="${part}"], [data-slot="${part}"]`,
      side: side as Side,
      children,
    })
  })
</script>

{#if !add}<Problem>A pin only works inside a preview.</Problem>{/if}
