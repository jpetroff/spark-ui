<!-- Live component from packages/<component>/src/examples/<example>.svelte. -->
<script lang="ts">
  import type { Component } from 'svelte'

  let { example = '' }: { example?: string } = $props()

  const examples = import.meta.glob<{ default: Component }>(
    '../../packages/*/src/examples/*.svelte',
  )

  const load = $derived.by(() => {
    const [component, name] = example.split('/')
    return examples[`../../packages/${component}/src/examples/${name}.svelte`]
  })
</script>

<div class="preview" data-preview data-spark-layer="0">
  {#if load}
    {#await load() then { default: Example }}
      <Example />
    {:catch}
      Couldn’t load the example “{example}”.
    {/await}
  {:else}
    There is no example “{example}”.
  {/if}
</div>

<style>
  .preview {
    padding: 32px;
    overflow-x: auto;
    border: 1px solid var(--color-ruling);
    font: 300 16px/1.5 var(--font-family-ui);
  }
  @media (max-width: 520px) {
    .preview { padding: 20px 16px; }
  }
</style>
