<!-- Labels around a preview: text on wide stages, numbers with a legend on narrow ones. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import { placePins, type Pin, type Placed, type Room } from '../lib/pins'

  let { pins, content, children }: { pins: Pin[]; content?: HTMLElement; children: Snippet } =
    $props()

  let frame = $state<HTMLElement>()
  let labels = $state<HTMLElement[]>([])
  let placed = $state.raw<(Placed | undefined)[]>([])
  const none: Room = { top: 0, right: 0, bottom: 0, left: 0 }
  let room = $state.raw(none)
  let over = $state.raw(none)
  let numbered = $state(false)
  // Numbers sit on the parts, so they need only half a dot beyond them.
  const dot = 20
  const padding = $derived(
    numbered
      ? { top: dot + over.top, right: dot + over.right, bottom: dot + over.bottom, left: dot + over.left }
      : room,
  )

  function place() {
    if (!content || !frame) return
    const sized = pins.map((pin, index) => ({ ...pin, width: labels[index]?.scrollWidth ?? 0 }))
    ;({ placed, room, overhang: over } = placePins(content, sized))
    const available = frame.parentElement!.clientWidth - 32
    numbered = content.offsetWidth + room.left + room.right > available
  }

  // Follow the component as it loads, resizes or opens.
  $effect(() => {
    if (!content || !frame || !pins.length) return
    // Once a frame: moving the labels can move an open popup, which reports a change again.
    let request = 0
    const schedule = () => {
      cancelAnimationFrame(request)
      request = requestAnimationFrame(place)
    }
    const resize = new ResizeObserver(schedule)
    for (const element of [content, frame.parentElement!, ...labels]) if (element) resize.observe(element)
    const mutation = new MutationObserver(schedule)
    mutation.observe(content, { childList: true, subtree: true, attributes: true })
    document.fonts.ready.then(schedule)
    return () => {
      cancelAnimationFrame(request)
      resize.disconnect()
      mutation.disconnect()
    }
  })
</script>

<div
  class="frame"
  class:pinned={pins.length > 0}
  bind:this={frame}
  style:padding={pins.length
    ? `${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px`
    : undefined}
>
  {@render children()}
  {#if pins.length}
    <ol
      class:numbered
      style:left="{padding.left}px"
      style:top="{padding.top}px"
      aria-label="Labelled parts"
    >
      {#each pins as pin, index (pin)}
        {@const point = placed[index]}
        <li
          class={pin.side}
          class:waiting={!point}
          style:left="{point?.x ?? 0}px"
          style:top="{point?.y ?? 0}px"
          style:--length="{point?.length ?? 0}px"
        >
          <span class="dot" aria-hidden="true">{numbered ? index + 1 : ''}</span>
          <span class="label" bind:this={labels[index]}>{@render pin.children()}</span>
        </li>
      {/each}
    </ol>
  {/if}
</div>
{#if numbered}
  <ol class="legend" aria-hidden="true">
    {#each pins as pin, index (pin)}
      <li><span class="dot">{index + 1}</span><span>{@render pin.children()}</span></li>
    {/each}
  </ol>
{/if}

<style>
  .pinned { position: relative; width: fit-content; max-width: 100%; }
  /* Over any popup in the preview; the stage keeps this order to itself. */
  .frame > ol { position: absolute; z-index: 9999; width: 0; height: 0; pointer-events: none; }
  .frame > ol > li { position: absolute; }
  .waiting { visibility: hidden; }

  .dot {
    position: absolute;
    width: 9px;
    height: 9px;
    margin: -4.5px;
    border: 2px solid var(--color-carbon);
    border-radius: 50%;
    background: var(--color-spark);
  }
  li::before { content: ''; position: absolute; background: var(--color-spark); }
  .label {
    position: absolute;
    width: max-content;
    max-width: 220px;
    padding: 3px 8px;
    border-radius: var(--radius-site);
    background: var(--color-spark);
    color: var(--color-carbon);
    font: 500 13px/20px var(--font-sans);
  }
  .top::before { bottom: 0; left: -0.5px; width: 1px; height: var(--length); }
  .top .label { bottom: var(--length); translate: -50%; }
  .bottom::before { top: 0; left: -0.5px; width: 1px; height: var(--length); }
  .bottom .label { top: var(--length); translate: -50%; }
  .left::before { right: 0; top: -0.5px; width: var(--length); height: 1px; }
  .left .label { right: var(--length); translate: 0 -50%; }
  .right::before { left: 0; top: -0.5px; width: var(--length); height: 1px; }
  .right .label { left: var(--length); translate: 0 -50%; }

  /* Hidden from view only: the labels still name the parts for screen readers. */
  .numbered li::before { display: none; }
  .numbered .label { opacity: 0; max-width: 1px; overflow: hidden; white-space: nowrap; }
  .numbered .dot, .legend .dot {
    display: grid;
    flex: none;
    place-items: center;
    width: 20px;
    height: 20px;
    margin: -10px;
    border: 0;
    color: var(--color-carbon);
    font: 600 12px/1 var(--font-sans);
  }
  .legend { display: grid; gap: 8px; justify-self: stretch; margin-top: 16px; }
  .legend li { display: flex; gap: 10px; color: var(--color-ash); font: 400 15px/20px var(--font-sans); }
  .legend li::before { display: none; }
  .legend .dot { position: static; margin: 0; }
</style>
