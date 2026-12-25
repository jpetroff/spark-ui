<script lang="ts">
  import Principles from './Principles.svelte'
  import Commands from './Commands.svelte'
  import { mesh } from './mesh'
</script>

<div class="sheet mx-auto border-x border-ruling">
  <header class="flex min-h-20 flex-wrap items-center justify-between gap-3 border-b border-ruling">
    <div class="inline-flex items-center gap-3 text-[26px] leading-[1.2] font-[625] tracking-[-0.035em]">
      <svg class="text-apricot" aria-hidden="true" width="31" height="31" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M2 9v14" transform="rotate(-21 2 16)"/>
        <path d="M6 6.5v19" transform="rotate(-14 6 16)"/>
        <path d="M10 4v24" transform="rotate(-7 10 16)"/>
        <path d="M14 1.5v29" transform="rotate(0 14 16)"/>
        <path d="M18 4v24" transform="rotate(7 18 16)"/>
        <path d="M22 6.5v19" transform="rotate(14 22 16)"/>
        <path d="M26 9v14" transform="rotate(21 26 16)"/>
      </svg>
      Spark UI
    </div>
    <nav class="flex flex-wrap font-medium text-ash" aria-label="Page sections">
      <a href="#design">Design principles</a>
      <a href="#agents">AI agents</a>
      <a href="#development">Development</a>
    </nav>
  </header>

  <main>
    <section class="split-7-5 hero">
      <div><h1>Design system for&nbsp;complex products</h1></div>
      <div>
        <p>
          Spark UI combines Ark UI components with&nbsp;semantic tokens and&nbsp;shared layouts. You&nbsp;and&nbsp;your
          AI&nbsp;agents can inspect and&nbsp;edit the&nbsp;React or&nbsp;Svelte source in&nbsp;your&nbsp;project.
        </p>
      </div>
    </section>

    <figure class="plate relative border-b border-ruling" aria-hidden="true">
      <canvas use:mesh class="pointer-events-none absolute"></canvas>
    </figure>

    <Principles />

    <section class="split agents" id="agents">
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

    <section class="split development bg-slab" id="development">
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
  </main>

  <footer class="flex items-center justify-between gap-6 py-6 text-[15px] leading-[1.4] text-ash">
    <span>Spark UI</span>
    <a class="underline underline-offset-4" href="#top">Back to top</a>
  </footer>
</div>

<style>
  .sheet {
    --inset: 40px;
    --gutter: 0px;
    width: min(1280px, 100% - 2 * var(--gutter));
  }
  header, footer {
    padding-inline: var(--inset);
  }
  nav {
    column-gap: var(--inset);
    font-size: 15px;
    line-height: 1.3;
  }
  nav a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }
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
  .plate canvas {
    top: calc(-1 * var(--bleed));
    left: calc(-1 * var(--gutter));
    width: calc(100% + 2 * var(--gutter));
    height: calc(100% + 2 * var(--bleed));
    mask-image:
      linear-gradient(to right, transparent, black var(--gutter), black calc(100% - var(--gutter)), transparent),
      linear-gradient(to bottom, transparent, black var(--bleed), black calc(100% - var(--bleed)), transparent);
    mask-composite: intersect;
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
    .sheet {
      --inset: 28px;
      --gutter: 32px;
    }
  }
  @media (max-width: 830px) {
    .sheet {
      --inset: 24px;
      --gutter: 16px;
    }
    header { padding-block: 16px; }
    nav { column-gap: 20px; font-size: 14px; }
    .hero > div { padding-block: 32px 16px; }
    .hero > div + div { padding-block: 0 36px; }
    .hero p { font-size: 17px; }
    .plate { --bleed: 24px; aspect-ratio: 2.7; }
    .agents > div, .development > div { padding-block: 32px; }
    .agents > div + div, .development > div + div { padding-top: 0; }
  }
  @media (max-width: 520px) {
    .sheet { --inset: 16px; }
    nav { column-gap: 16px; font-size: 13px; }
    nav a { min-height: 32px; }
    .plate { aspect-ratio: 2; }
    .development > div:first-child { padding-bottom: 24px; }
  }
</style>
