<!--
  A live component on a stage.

  <preview example="button/slots" code />        an example file, with its source
  <preview component="button" variant="outline" state="hover">     (label on the next line)
  <preview example="menu/open" static />        a picture: it takes no focus or clicks
  <pin part="icon" side="bottom">Icon</pin>      a label attached to a part, inside the tag
-->
<script lang="ts">
  import { untrack, type Snippet } from 'svelte'
  import Embed from './Embed.svelte'
  import ExampleSource from './ExampleSource.svelte'
  import Pins from './Pins.svelte'
  import Problem from './Problem.svelte'
  import { componentProps, type Attributes } from '../lib/component'
  import { forcedStates } from '../lib/force-state'
  import { setPinRegistry, type Pin } from '../lib/pins'

  interface Props {
    attributes?: Attributes
    /** The opening tag as written; it ends in /> when there is no content. */
    raw?: string
    children?: Snippet
  }
  let { attributes = {}, raw = '', children }: Props = $props()

  const parsed = $derived.by(() => {
    const { example, component, export: exported, state, target, code, layer, density } = attributes
    const { align, height, static: still, ...rest } = attributes
    const stage = { layer, density, align, height, still: still !== undefined }
    for (const name of ['example', 'component', 'export', 'state', 'target', 'code']) delete rest[name]
    for (const name of ['layer', 'density', 'data-layout']) delete rest[name]
    try {
      if (!example && !component) throw new Error('A preview needs an example or a component.')
      if (state && !forcedStates.includes(state)) {
        throw new Error(`Unknown state “${state}”. Use ${forcedStates.join(', ')}.`)
      }
      const props = component ? componentProps(rest) : undefined
      return { example, component, exported, state, target, code, stage, props }
    } catch (error) {
      return { problem: (error as Error).message }
    }
  })
  const empty = $derived(raw.trimEnd().endsWith('/>'))

  let pins = $state.raw<Pin[]>([])
  let content = $state<HTMLElement>()
  // Pins call this from their effects, which must not depend on the list they change.
  setPinRegistry((pin) => {
    pins = [...untrack(() => pins), pin]
    return () => (pins = untrack(() => pins).filter((other) => other !== pin))
  })
</script>

{#if parsed.problem !== undefined}
  <Problem>{parsed.problem}</Problem>
{:else}
  {@const { example, component, exported, state, target, code, stage, props } = parsed}
  <div class="preview" data-layout={attributes['data-layout']}>
    <div
      class={['stage', stage.align]}
      class:pinned={pins.length > 0}
      style:min-height={stage.height && `${parseInt(stage.height)}px`}
      data-preview
      data-spark-layer={stage.layer ?? '0'}
      data-density={stage.density}
      inert={stage.still}
    >
      <Pins {pins} {content}>
        <div class="content" bind:this={content}>
          <Embed
            {example}
            {component}
            {exported}
            componentProps={props}
            force={state}
            {target}
            still={stage.still}
            children={component && !empty ? children : undefined}
          />
        </div>
      </Pins>
    </div>
    <!-- An example takes no content of its own, but its pins still have to register. -->
    {#if example && !empty}<div hidden>{@render children?.()}</div>{/if}
    {#if example && code !== undefined}<ExampleSource {example} />{/if}
  </div>
{/if}

<style>
  .stage {
    isolation: isolate;
    border-radius: var(--radius-site);
    padding: 32px;
    overflow-x: auto;
    border: 1px solid var(--color-ruling);
    font: 300 16px/1.5 var(--font-family-ui);
  }
  /* Popups are placed against this box, so they stay put when the page above them changes. */
  .content { position: relative; }
  .center { display: grid; justify-items: center; align-items: center; }
  .end { display: grid; justify-items: end; }
  .pinned { display: grid; justify-items: center; }
  .pinned .content { width: fit-content; max-width: 100%; }
  /* A preview and its source share one outline. */
  .stage:has(~ :global(:not([hidden]))) { border-radius: var(--radius-site) var(--radius-site) 0 0; }
  .preview > :global(* + *) {
    margin-top: 0;
    border-top: 0;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }
  @media (max-width: 520px) {
    .stage { padding: 20px 16px; }
  }
</style>
