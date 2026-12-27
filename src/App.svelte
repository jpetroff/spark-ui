<script lang="ts">
  import Layout from './Layout.svelte'
  import Principles from './Principles.svelte'
  import Commands from './Commands.svelte'
  import { mesh, meshPalettes } from './mesh'

  let glare = $state<HTMLCanvasElement>()
  let paletteIndex = $state(0)
  const palette = $derived(meshPalettes[paletteIndex])
</script>

<Layout>
  <section class="split by-7-5 hero">
    <div><h1>Design system for&nbsp;complex products</h1></div>
    <div>
      <p>
        Spark UI combines Ark UI components with&nbsp;semantic tokens and&nbsp;shared layouts. You&nbsp;and&nbsp;your
        AI&nbsp;agents can inspect and&nbsp;edit the&nbsp;React or&nbsp;Svelte source in&nbsp;your&nbsp;project.
      </p>
    </div>
  </section>

  <div class="relative">
    <figure class="plate relative border-b border-ruling" aria-hidden="true">
      <div class="mesh pointer-events-none absolute">
        <canvas use:mesh={{ palette, glare }} class="size-full"></canvas>
        <canvas bind:this={glare} class="glare absolute inset-0 size-full"></canvas>
      </div>
    </figure>
    <button
      type="button"
      class="absolute inset-0 size-full focus-visible:-outline-offset-2"
      aria-label="Change mesh palette, currently {palette.name}"
      onclick={() => (paletteIndex = (paletteIndex + 1) % meshPalettes.length)}
    ></button>
  </div>

  <Principles />

  <section class="split by-half agents" id="agents">
    <div class="grid content-start gap-6">
      <h2>Local documentation<br />for AI agents</h2>
      <p>
        After setup, the <code class="text-base text-chalk">.spark-ui/</code> directory contains
        editable Markdown for your framework. An agent can look up component parts, props and
        usage examples offline, then check them against your source.
      </p>
    </div>
    <div><Commands /></div>
  </section>

  <section class="split by-half development bg-slab" id="development">
    <div><h2>Developing Spark UI</h2></div>
    <div>
      <p>
        In design systems I’ve worked with, Figma often held the only explanation for how
        components fit together. I had to make the same layout decisions again in code.
      </p>
      <p>
        I’m developing Spark UI to keep those decisions in the components and tokens that use
        them. The project is ongoing.
      </p>
    </div>
  </section>
</Layout>

<style>
  .hero > div {
    display: flex;
    align-items: center;
    padding-block: 60px;
    background: var(--color-jet);
    position: relative;
    z-index: -2;
  }
  .hero p {
    font-size: clamp(18px, 1.42vw, 21px);
    line-height: 1.46;
    letter-spacing: -0.01em;
    max-width: 45ch;
  }
  .plate {
    --bleed: 192px;
    aspect-ratio: 4.7;
    background: var(--color-jet);
    position: relative;
    z-index: -1;
  }
  .mesh {
    top: calc(-1 * var(--bleed));
    left: calc(-1 * var(--gutter));
    width: calc(100% + 2 * var(--gutter));
    height: calc(100% + 2 * var(--bleed));
    mask-image:
      linear-gradient(to right, transparent, black var(--gutter), black calc(100% - var(--gutter)), transparent),
      linear-gradient(to bottom, transparent, black var(--bleed), black calc(100% - var(--bleed)), transparent);
    mask-composite: intersect;
  }
  .glare { display: none; }
  @media (prefers-reduced-motion: no-preference) {
    .glare {
      display: block;
      filter: brightness(1.7);
      mask-image: linear-gradient(112deg, transparent 41%, #0003 47%, black 50%, #0002 52%, transparent 56%);
      mask-size: 300% 100%;
      mask-repeat: no-repeat;
      animation: shimmer 7s linear infinite;
    }
  }
  @keyframes shimmer {
    0%, 8% { mask-position: 100% 0; }
    48%, 100% { mask-position: 0 0; }
  }
  .plate::after {
    content: '';
    position: absolute;
    inset: 0;
    background:
      linear-gradient(to right, var(--color-ruling) 1px, transparent 1px) 0 0 / 8.33333% 100%,
      linear-gradient(to bottom, var(--color-ruling) 1px, transparent 1px) 0 0 / 100% 33.33333%;
    opacity: 0.45;
  }
  .agents > div {
    padding-block: 64px;
  }
  .development > div {
    padding-block: 52px;
    font-size: 16px;
  }
  @media (max-width: 1120px) {
    .plate { --bleed: 32px; }
  }
  @media (max-width: 830px) {
    .hero > div { padding-block: 32px 16px; }
    .hero > div + div { padding-block: 0 36px; }
    .hero p { font-size: 17px; }
    .plate { --bleed: 24px; aspect-ratio: 2.7; }
    .agents > div, .development > div { padding-block: 32px; }
    .agents > div + div, .development > div + div { padding-top: 0; }
  }
  @media (max-width: 520px) {
    .plate { aspect-ratio: 2; }
    .development > div:first-child { padding-bottom: 24px; }
  }
</style>
