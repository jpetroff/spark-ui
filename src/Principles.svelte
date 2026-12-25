<script lang="ts">
  import AccessExample from './AccessExample.svelte'

  const topics = [
    {
      title: 'Full code ownership',
      paragraphs: [
        'The registry copies component source into your project. You can edit the markup, change defaults and add variants without a separate Spark UI runtime.',
        'Use the Select component with props and slots, compose it from individual parts, or define its options and part attributes in JSON.',
      ],
    },
    {
      title: 'Shared semantic layouts',
      paragraphs: [
        'A Combo defines three positions for an icon, a label with an optional description, and a trailing control. Select options, menu items and table rows share this structure.',
        'Semantic tokens define the gaps and insets for components and page layouts. An agent adding a row can reuse the same spacing rules.',
      ],
    },
    {
      title: 'Size profiles depending on context',
      paragraphs: [
        'A size profile sets type, icon size, row height and spacing for a group of components. Set the profile on a container to apply it to its contents.',
        'I use the default profile for a form and the small profile for a popover or notification. Each project can change those values and decide where to use them.',
      ],
    },
  ]

  let active = $state<number | null>(0)
  let selected = $state('comment')
</script>

<section class="split principles" id="design" aria-label="Design principles">
  <div class="content-center">
    {#each topics as topic, index}
      {@const expanded = active === index}
      <div class="topic" class:expanded>
        <h2>
          <button
            type="button"
            class="flex w-full items-center justify-between gap-3 text-left"
            aria-expanded={expanded}
            aria-controls="explain-{index} example"
            onclick={() => (active = expanded ? null : index)}
          >
            {topic.title}
            <span class="sign relative size-[18px] shrink-0" aria-hidden="true"></span>
          </button>
        </h2>
        <div class="explanation pb-8" id="explain-{index}" hidden={!expanded}>
          {#each topic.paragraphs as paragraph}
            <p>{paragraph}</p>
          {/each}
        </div>
      </div>
    {/each}
  </div>

  <div class="stage flex items-center justify-center bg-slab" id="example">
    {#if active === 2}
      <div class="grid w-full max-w-[460px] gap-5">
        <p class="text-[21px] text-chalk">Modern theme</p>
        <table class="tabular-nums" aria-label="Size profiles in pixels">
          <thead>
            <tr><th>Profile</th><th>Min. height</th><th>Icon</th><th>Gap</th></tr>
          </thead>
          <tbody>
            <tr><td>Small</td><td>28 px</td><td>18 px</td><td>6 px</td></tr>
            <tr class="text-apricot"><td>Default</td><td>36 px</td><td>18 px</td><td>8 px</td></tr>
            <tr><td>Large</td><td>42 px</td><td>20 px</td><td>10 px</td></tr>
          </tbody>
        </table>
        <p class="text-[15px] leading-[1.4]">Values shown at a 16 px root font size.</p>
        <code class="text-[14px] leading-normal text-apricot">
          &lt;form data-density="default"&gt;<br />
          　&lt;aside data-density="sm"&gt;…&lt;/aside&gt;<br />
          &lt;/form&gt;
        </code>
      </div>
    {:else}
      {#key active}
        <AccessExample measured={active === 1} bind:selected />
      {/key}
    {/if}
  </div>
</section>

<style>
  .principles > div { padding-block: 56px;  }
  .topic { border-top: 1px solid var(--color-ruling); }
  .topic:last-child { border-bottom: 1px solid var(--color-ruling); }
  .expanded { border-color: var(--color-apricot); }
  .content-center {
    background: color-mix(in srgb, var(--color-carbon) 72%, transparent);
  }
  .stage {
    background: color-mix(in srgb, var(--color-slab) 72%, transparent);
  }
  button {
    color: var(--color-ash);
    font-size: clamp(20px, 1.85vw, 27px);
    font-weight: 500;
    letter-spacing: -0.025em;
    line-height: 1.22;
    padding-block: 24px;
  }
  button:hover, .expanded button { color: var(--color-chalk); }
  button:hover .sign, .expanded .sign { color: var(--color-apricot); }
  .sign::before, .sign::after {
    content: '';
    position: absolute;
    inset: calc(50% - 0.75px) 0 auto;
    height: 1.5px;
    background: currentColor;
  }
  .sign::after { transform: rotate(90deg); }
  .expanded .sign::after { display: none; }
  .explanation { font-size: 17px; }
  .explanation p { max-width: 48ch; }
  table { width: 100%; font-size: 16px; }
  th { font-weight: 500; color: var(--color-ash); }
  th, td {
    padding: 16px 8px;
    border-block: 1px solid var(--color-ruling);
    text-align: right;
  }
  tr > :first-child { padding-left: 0; text-align: left; }
  tr > :last-child { padding-right: 0; }
  @media (max-width: 1120px) {
    .principles > div { padding-block: 40px; }
  }
  @media (max-width: 830px) {
    .principles > div { padding-block: 32px; }
    .stage { min-height: 392px; border-top: 1px solid var(--color-ruling); }
  }
  @media (max-width: 520px) {
    .principles > div { padding-block: 28px; }
    .principles .stage { min-height: 360px; padding-block: 24px; }
    button { padding-block: 20px; }
    .explanation { font-size: 16px; }
    table { font-size: 14px; table-layout: fixed; }
    th, td { padding: 12px 4px; }
    th:first-child { width: 26%; }
    th:nth-child(2) { width: 29%; }
    code { font-size: 12px; overflow-wrap: anywhere; }
  }
</style>
