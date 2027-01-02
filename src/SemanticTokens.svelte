<script lang="ts">
  import { Button } from '@spark/button/svelte.ts'
  import { Input } from '@spark/input/svelte.ts'
  import { ListItem } from '@spark/list-item/svelte.ts'
  import Folder from '@lucide/svelte/icons/folder'
  import ChevronRight from '@lucide/svelte/icons/chevron-right'
  import ArrowRight from '@lucide/svelte/icons/arrow-right'
  import PanelsTopLeft from '@lucide/svelte/icons/panels-top-left'
  import Pencil from '@lucide/svelte/icons/pencil'

  let layout = $state('narrow')
  let example = $state('ListItem')
  let project = $state('Spark UI')
  const wide = $derived(layout === 'wide')
  const next = $derived(wide ? 'narrow' : 'wide')
</script>

<section class="split by-half tokens" id="semantic-tokens" aria-labelledby="tokens-title">
  <div class="copy">
    <h2 id="tokens-title">Semantic tokens</h2>
    <p class="mt-6">A system built to cover all design aspects with&nbsp;semantic&nbsp;tokens and layouts.</p>
    <p>
      Instead of arbitrary CSS paddings or&nbsp;Tailwind&nbsp;classes&nbsp;&mdash;&nbsp;<code class="text-mist">data-layout</code> with&nbsp;descriptive, composable layout names.
    </p>
    <p>Easy to change and extend by hand or with AI agents.</p>
  </div>

  <div class="demo">
    <fieldset>
      <legend class="sr-only">Layout</legend>
      {#each ['Narrow', 'Wide'] as name}
        <label>
          <input type="radio" name="layout" value={name.toLowerCase()} bind:group={layout} />
          {name}
        </label>
      {/each}
    </fieldset>

    <figure data-density="default">
      <figcaption class="sr-only" aria-live="polite">
        {example} with data-layout="{layout}". Top and bottom use --space-layout-{wide ? 'minor' : 'major'}.
        Left and right use --space-layout-{wide ? 'major' : 'minor'}.
        The combo uses --space-row-inline and --space-row-block in both layouts.
      </figcaption>
      <div class="box" data-layout={layout}>
        <code class="guide top block-space" aria-hidden="true">--space-layout-{wide ? 'minor' : 'major'}</code>
        <code class="guide top side-space" aria-hidden="true">--space-layout-{wide ? 'major' : 'minor'}</code>

        <div class="row">
          {#if example === 'ListItem'}
            <ListItem label="Projects">
              {#snippet icon()}<Folder />{/snippet}
              {#snippet endIcon()}<ChevronRight />{/snippet}
            </ListItem>
          {:else if example === 'Button'}
            <Button onclick={() => (layout = next)}>
              {#snippet icon()}<PanelsTopLeft />{/snippet}
              {#snippet endIcon()}<ArrowRight />{/snippet}
              Try {next}
            </Button>
          {:else}
            <Input aria-label="Project name" placeholder="Project name" bind:value={project}
              parts={{ control: { 'data-combo': 'block' } }}>
              {#snippet startIcon()}<Pencil />{/snippet}
            </Input>
          {/if}
        </div>

        <code class="guide bottom inline-space" aria-hidden="true">--space-row-inline</code>
        <code class="guide bottom row-space" aria-hidden="true">--space-row-block</code>
      </div>
    </figure>

    <fieldset>
      <legend class="sr-only">Component</legend>
      {#each ['ListItem', 'Button', 'Input'] as name}
        <label>
          <input type="radio" name="example" value={name} bind:group={example} />
          {name}
        </label>
      {/each}
    </fieldset>
  </div>
</section>

<style>
  .tokens {
    --edge: clamp(80px, 12vw, 160px);
    position: relative;
    isolation: isolate;
    overflow: clip;
    background: linear-gradient(90deg, var(--color-jet) 50%, var(--color-graphite) 50%);
  }
  .tokens::before {
    content: '';
    position: absolute;
    z-index: -1;
    top: 50%;
    left: 50%;
    translate: -50% -50%;
    width: var(--edge);
    height: 100%;
    background:
      linear-gradient(90deg, #0002, transparent 40%, #919cbd0a 60%, transparent),
      url('./assets/token-seam.svg') center / 100% auto repeat-y;
    mask-image: linear-gradient(90deg, transparent, black 30% 70%, transparent);
  }
  .tokens > div {
    padding-block: 72px 80px;
    align-content: center;
  }
  .copy { padding-right: calc(var(--edge) / 2); }
  .copy p { max-width: 43ch; font-size: clamp(18px, 1.55vw, 20px); }
  .copy code { font-size: 0.94em; white-space: nowrap; }
  .tokens .demo {
    container-type: inline-size;
    padding-left: calc(var(--edge) / 2);
    border: 0;
    background: radial-gradient(ellipse at right, #10111859, transparent 80%);
  }

  fieldset {
    display: flex;
    border-bottom: 1px solid var(--color-crossing);
  }
  label {
    position: relative;
    display: grid;
    align-items: center;
    min-height: 46px;
    padding-inline: clamp(12px, 4cqi, 24px);
    font-weight: 550;
    color: var(--color-ash);
  }
  label:first-of-type { padding-left: 0; }
  label input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
  label:hover { color: var(--color-chalk); }
  label:has(:checked) {
    color: var(--color-spark);
    background: linear-gradient(currentColor 0 0) bottom / 100% 2px no-repeat;
  }
  label:has(:focus-visible) { outline: 2px solid var(--color-spark); outline-offset: 3px; }

  /* Magnify the real layout and combo together, leaving the labels at reading size. */
  figure {
    --scale: 1.65;
    --caption: clamp(12px, 3.65cqi, 16px);
    --major: var(--color-spark);
    --minor: #a4d8ff;
    --inline: #dfb4ff;
    --block: #9debac;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
    height: clamp(256px, 62cqi, 334px);
    padding-inline: 2cqi;
  }
  .box {
    --x: var(--space-layout-minor);
    --y: var(--space-layout-major);
    --top-color: var(--major);
    --side-color: var(--minor);
    position: relative;
    zoom: var(--scale);
    border-radius: calc(var(--radius-control) / var(--scale));
    background: var(--color-jet);
    color: var(--top-color);
    outline: 1px solid var(--color-crossing);
  }
  .box[data-layout='wide'] {
    --x: var(--space-layout-major);
    --y: var(--space-layout-minor);
    --top-color: var(--minor);
    --side-color: var(--major);
  }
  .box::before, .row, .row::after, .row > :global([data-combo~='block']) {
    border-radius: inherit;
  }
  /* Keep the hero's hairlines and square samples at screen size as the demo zooms.
     The inherited padding moves the color boundary without breaking the pattern. */
  .box::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    padding-inline: inherit;
    background: linear-gradient(currentColor 0 0) content-box, var(--side-color);
    mask:
      url('./assets/token-mesh.svg') 0 0 / calc(6px / var(--scale)) calc(8px / var(--scale)),
      linear-gradient(110deg, #000e, #0007 12%, black 32%, #0006 67%, #000e 85%, #0009 92%, black);
    mask-composite: intersect;
  }

  .row {
    position: relative;
    background: var(--color-jet);
    color: var(--color-chalk);
  }
  .row::after {
    content: '';
    position: absolute;
    pointer-events: none;
    inset: var(--space-row-block) calc(var(--space-row-inline) + var(--size-border));
    border: 1px dashed color-mix(in srgb, var(--block) 65%, transparent);
    border-inline-color: color-mix(in srgb, var(--inline) 75%, transparent);
  }
  .row :global([data-slot='icon']) {
    display: inline-flex;
    align-items: center;
    color: inherit;
    pointer-events: none;
  }
  .row :global(svg) { width: var(--size-icon); height: var(--size-icon); stroke-width: 1.6; }
  .row :global(button) {
    display: flex;
    width: 100%;
    background: #333750;
    font-weight: 550;
  }
  .row :global(button:hover) { background: #414869; }
  .row :global(.spark-input-control) { align-items: center; cursor: text; }
  .row :global(.spark-input-control [data-slot='icon']) { height: var(--line-height-control); }
  .row :global(input) {
    min-width: 0;
    flex: 1;
    line-height: var(--line-height-control);
    outline: none;
  }
  .row :global(.spark-input-control:focus-within) { outline: 2px solid var(--color-mist); }

  /* Each leader ends halfway into the padding it describes. */
  .guide {
    position: absolute;
    z-index: 1;
    width: 50%;
    height: calc(64px / var(--scale));
    display: flex;
    font-size: calc(var(--caption) / var(--scale));
    line-height: 1.3;
    white-space: nowrap;
    pointer-events: none;
  }
  .top { bottom: 100%; }
  .bottom { top: 100%; align-items: end; }
  .guide::before, .guide::after {
    content: '';
    position: absolute;
    left: var(--pin);
    translate: -50%;
    background: currentColor;
  }
  .guide::before {
    width: calc(1px / var(--scale));
    height: calc(100% - 1.8em + var(--depth));
    opacity: 0.8;
  }
  .guide::after { width: calc(5px / var(--scale)); aspect-ratio: 1; }
  .top::before { top: 1.8em; }
  .top::after { top: calc(100% + var(--depth)); translate: -50% -50%; }
  .bottom::before { bottom: 1.8em; }
  .bottom::after { bottom: calc(100% + var(--depth)); translate: -50% 50%; }
  .block-space {
    left: 0;
    --pin: 45%;
    --depth: calc(var(--y) / 2);
    color: var(--top-color);
  }
  .side-space {
    right: 0;
    justify-content: end;
    --pin: calc(100% - var(--x) / 2);
    --depth: calc(var(--y) + var(--size-row-min) / 3);
    color: var(--side-color);
  }
  .inline-space {
    left: 0;
    --pin: calc(var(--x) + var(--space-row-inline) / 2);
    --depth: calc(var(--y) + var(--size-row-min) / 2);
    color: var(--inline);
  }
  .row-space {
    right: 0;
    justify-content: end;
    --pin: 30%;
    --depth: calc(var(--y) + var(--space-row-block) / 2);
    color: var(--block);
  }
  @media (prefers-reduced-motion: no-preference) {
    /* Move the measurement lines with the padding as the two axes trade places. */
    .box, .box::before, .guide, .guide::before, .guide::after {
      transition-duration: 220ms;
      transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);
      transition-property: padding, color, height, left, top, bottom;
    }
    .box::before { transition-property: background-color; }
  }
  @container (width < 440px) {
    figure { --scale: 1.35; padding: 0; }
  }
  @container (width < 320px) {
    figure { --scale: 1.15; --caption: 3.9cqi; }
  }
  @media (max-width: 830px) {
    .tokens {
      --edge: 100px;
      background: var(--color-jet);
    }
    .tokens::before { display: none; }
    .tokens .copy { padding: 40px var(--inset) 56px; }
    .copy p { font-size: 16px; }
    .tokens .demo {
      position: relative;
      padding: 52px var(--inset) 44px;
      background-color: var(--color-graphite);
    }
    .demo::before {
      content: '';
      position: absolute;
      left: 50%;
      top: 0;
      translate: -50% -50%;
      rotate: 90deg;
      width: var(--edge);
      height: calc(100cqi + 2 * var(--inset));
      background: url('./assets/token-seam.svg') center / 100% auto repeat-y;
    }
  }
</style>
