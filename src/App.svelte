<script lang="ts">
  import ArrowRight from '@lucide/svelte/icons/arrow-right'
  import { sparkIcon, storybookIcon } from './assets/icons.svelte'
  import Layout from './Layout.svelte'
  import SemanticTokens from './SemanticTokens.svelte'
  import AiReady from './AiReady.svelte'
  import { clipboard } from './copy.svelte'
  import CopyButton from './docs/elements/CopyButton.svelte'
  import { preferences } from './docs/lib/preferences.svelte'
  import { mesh, meshPalettes } from './mesh'

  let glare = $state<HTMLCanvasElement>()
  let paletteIndex = $state(0)
  const palette = $derived(meshPalettes[paletteIndex])

  let source = $state<HTMLElement>()
  const install = 'npx shadcn@latest add'
  const registry = 'https://spark.evgn.link/r/'
  const component = 'button'
  const command = $derived(`${install} ${registry}${component}-${preferences.framework}.json`)
</script>

<Layout pinned="always" illuminated>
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

  <section class="split by-7-5 installation" id="installation" aria-labelledby="install-title">
    <div>
      <h2 id="install-title">Installation</h2>
      <p class="mt-4">Use the shadcn CLI to add Button from the Spark UI registry.</p>

      <div class="mt-7 rounded-(--radius-control) border border-ruling bg-jet">
        <div class="flex items-center justify-between rounded-t-(--radius-control) border-b border-ruling bg-slab px-4">
          <fieldset class="flex gap-6">
            <legend class="sr-only">Framework</legend>
            {#each ['React', 'Svelte'] as name}
              <label class="relative text-base font-medium text-ash hover:text-chalk">
                <input
                  class="peer absolute inset-0 size-full cursor-pointer opacity-0"
                  type="radio"
                  name="framework"
                  value={name.toLowerCase()}
                  bind:group={preferences.framework}
                />
                <span class="grid min-h-12 place-items-center border-b-2 border-transparent
                  peer-checked:border-spark peer-checked:text-spark
                  peer-focus-visible:outline-2 peer-focus-visible:outline-spark"
                >{name}</span>
              </label>
            {/each}
          </fieldset>
          <CopyButton text={command} what="Command" {source} />
        </div>
        <code bind:this={source} class="block p-4 text-sm leading-6 wrap-anywhere"
          >{install} <span class="registry text-mist">{registry}<span class="whitespace-nowrap"
            ><span data-label="Component name">{component}</span>-<span data-label="Framework">{preferences.framework}</span>.json</span
          ></span></code>
      </div>
      <span class="sr-only">The component name is {component} and the framework is {preferences.framework}.</span>
      <a class="components-link" href="/storybook">
        {@render storybookIcon({ width: 15, height: 18 })}
        All components <ArrowRight size={18} />
      </a>
      <div role="status" class="text-sm text-spark" class:sr-only={!!clipboard.copied}>{clipboard.status}</div>
    </div>

    <div class="grid content-start gap-5 text-base">
      <div>
        <h3>Full code ownership</h3>
        <p>
          The CLI copies the full source into your project with minimal dependencies.
          You and your AI agents can edit every file.
        </p>
      </div>
      <div>
        <h3>Headless and accessible</h3>
        <p>
          Keyboard navigation and focus management come built in. Use your own CSS or
          a theme with semantic tokens.
        </p>
      </div>
      <div>
        <h3>React and Svelte</h3>
        <p>Both versions use Ark UI and Zag state machines. More frameworks are coming.</p>
      </div>
    </div>
  </section>

  <SemanticTokens />
  <AiReady />

  <section class="project-note bg-jet border-b border-ruling" aria-labelledby="project-title">
    {@render sparkIcon({ on: false, size: 72, class: 'text-spark ' })}
    <h2 id="project-title">Spark UI puts good design principles into practice.</h2>
    <p>Core principles and foundations are ready for you to adapt and extend to fit your product.</p>
    <p>
      Components and themes, however, are still in active development: check for updates and
      <a href="https://github.com/jpetroff/spark-ui">Contribute on GitHub</a>
    </p>
  </section>
</Layout>

<style>
  /* The ray is only visible where it meets a rule. The first three hits
     follow the ON mark, the cropped mesh crest and the 7/5 column split. */
  :global {
    .illuminated {
      --radius-control: var(--radius-site);
      --bloom: color-mix(in srgb, var(--color-spark) 4%, transparent);
      --reflection: color-mix(in srgb, var(--color-spark) 8%, var(--color-ruling));
    }
    .illuminated main :where(a, button, label) { border-radius: var(--radius-control); }
    .illuminated > header {
      --hit: calc(var(--inset) / 2 + 90px);
      --intensity: 36%;
    }
    .illuminated > header svg {
      filter: drop-shadow(0 0 7px color-mix(in srgb, var(--color-spark) 19%, transparent))
        drop-shadow(0 0 22px color-mix(in srgb, var(--color-spark) 14%, transparent));
    }
    .illuminated .project-note > svg {
      filter: drop-shadow(0 0 16px color-mix(in srgb, var(--color-spark) 13%, transparent));
    }
    .illuminated .hero {
      position: relative;
      --hit: calc(26% + 96px);
      --intensity: 52%;
    }
    .illuminated .installation {
      --hit: 58.3333%;
      --intensity: 24%;
      --exit: 92%;
    }
    .illuminated > header::after,
    .illuminated .hero::after,
    .illuminated .installation::before {
      content: '';
      position: absolute;
      pointer-events: none;
      inset-inline: 0;
      top: -60px;
      /* The middle pixel lands on the existing 1px rule. */
      height: 119px;
      --glint: color-mix(in srgb, var(--color-spark) var(--intensity), transparent);
      background:
        radial-gradient(ellipse 18px 2px at var(--hit) center, var(--glint), transparent),
        radial-gradient(ellipse 96px 1px at var(--hit) center, var(--glint), transparent) center / 100% 1px no-repeat,
        radial-gradient(ellipse 54px 7px at var(--hit) center, color-mix(in srgb, var(--color-spark) 7%, transparent), transparent),
        radial-gradient(ellipse 124px 58px at var(--hit) center, var(--bloom), transparent);
    }
    .illuminated > header::after,
    .illuminated .hero::after { top: auto; bottom: -60px; }

    /* A wider, dimmer reflection turns at the right edge of Semantic tokens
       and crosses the AI ready column divider on the way back. */
    .illuminated #semantic-tokens {
      --exit: 58%;
      overflow-clip-margin: 1px;
    }
    .illuminated .project-note { position: relative; }
    .illuminated #semantic-tokens::after {
      --bounce-side: right;
      --turn: 15%;
      right: -1px;
    }
    .illuminated .project-note::after {
      --bounce-side: left;
      --turn: 30%;
      left: -1px;
    }
    .illuminated #semantic-tokens::after,
    .illuminated .project-note::after {
      content: '';
      pointer-events: none;
      position: absolute;
      inset-block: 0;
      width: 72px;
      background:
        radial-gradient(ellipse 1px 140px at center var(--turn), var(--reflection), var(--color-ruling)) var(--bounce-side) / 1px 100% no-repeat,
        radial-gradient(ellipse 72px 110px at var(--bounce-side) var(--turn), var(--bloom), transparent);
    }
    .illuminated #ai-ready { --exit: 9%; }
    .illuminated #semantic-tokens fieldset,
    .illuminated #ai-ready .views {
      --reflection: color-mix(in srgb, var(--color-spark) 8%, var(--color-crossing));
      --rule: var(--color-crossing);
    }
    .illuminated #semantic-tokens fieldset:first-of-type { --exit: 94%; }
    .illuminated #semantic-tokens fieldset:last-of-type { --exit: 39%; }
    .illuminated #ai-ready .views { --exit: 9%; }
    .illuminated #semantic-tokens fieldset,
    .illuminated #ai-ready .views,
    .illuminated .installation,
    .illuminated #semantic-tokens,
    .illuminated #ai-ready {
      border-image: linear-gradient(90deg,
        var(--rule, var(--color-ruling)) calc(var(--exit) - 22%),
        var(--reflection) var(--exit),
        var(--rule, var(--color-ruling)) calc(var(--exit) + 22%)) 1;
    }
    @media (width > 830px) {
      .illuminated .installation > div + div {
        border-image: linear-gradient(var(--reflection), var(--color-ruling) 32%) 1;
      }
      .illuminated #ai-ready > div + div {
        border-image: linear-gradient(var(--color-ruling), var(--reflection) 33%, var(--color-ruling) 62%) 1;
      }
    }
    @media (max-width: 830px) {
      .illuminated > header { --hit: calc(var(--inset) / 2 + 72px); }
      .illuminated .installation { --hit: 66%; --exit: 90%; }
      .illuminated #semantic-tokens { --exit: 67%; }
      .illuminated #semantic-tokens fieldset:last-of-type { --exit: 71%; }
      .illuminated #ai-ready .views { --exit: 52%; }
      .illuminated #ai-ready { --exit: 24%; }
      .illuminated .project-note::after { --turn: 76%; }
    }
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
  .installation {
    position: relative;
    background: color-mix(in srgb, var(--color-carbon) 85%, transparent);
  }
  .installation > div { padding-block: 48px; }
  .installation p { max-width: none; }
  .installation h3 {
    margin-bottom: 4px;
    font-size: 19px;
    font-weight: 550;
    letter-spacing: -0.015em;
  }
  .installation > div:first-child { container-type: inline-size; }
  .registry { display: inline-block; max-width: 100%; }
  /* Keep each guide attached to its word when the command wraps. */
  [data-label] {
    position: relative;
    display: inline-block;
    border-bottom: 1px solid var(--color-mist);
  }
  [data-label]::before {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    height: 32px;
    border-left: 1px solid var(--color-mist);
  }
  [data-label]::after {
    content: attr(data-label) / '';
    position: absolute;
    top: calc(100% + 36px);
    right: 10px;
    color: var(--color-ash);
    font: 500 14px/24px var(--font-sans);
  }
  [data-label] + [data-label]::after { left: 10px; right: auto; }
  .components-link {
    display: flex;
    align-items: center;
    gap: 8px;
    width: fit-content;
    min-height: 40px;
    margin-top: 10px;
    color: var(--color-spark);
    font-size: 16px;
    font-weight: 550;
  }
  .components-link:hover { text-decoration: underline; text-underline-offset: 4px; }
  .project-note {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: clamp(40px, 5vw, 64px) var(--inset);
    text-align: center;
  }
  .project-note h2 {
    margin-block: 24px 20px;
    max-width: 24ch;
  }
  .project-note p {
    max-width: 55ch;
    font-size: clamp(16px, 1.6vw, 18px);
    text-wrap: balance;
  }
  .project-note a {
    color: var(--color-spark);
    font-weight: 700;
    white-space: nowrap;
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  .project-note a:hover { color: var(--color-chalk); }
  @container (width < 37rem) {
    .installation code { text-align-last: right; }
  }
  @container (width < 26rem) {
    .components-link { margin-top: 48px; }
  }
  @media (max-width: 1120px) {
    .plate { --bleed: 32px; }
  }
  @media (max-width: 830px) {
    .hero > div { padding-block: 32px 16px; }
    .hero > div + div { padding-block: 0 36px; }
    .hero p { font-size: 17px; }
    .plate { --bleed: 24px; aspect-ratio: 2.7; }
    .installation > div { padding-block: 32px; }
    .installation > div:first-child { padding-bottom: 20px; }
    .installation > div + div { padding-top: 0; }
  }
  @media (max-width: 520px) {
    .plate { aspect-ratio: 2; }
    .installation code { font-size: 13px; }
  }
</style>
