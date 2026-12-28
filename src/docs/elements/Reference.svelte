<!-- <reference component="button" page="props" />: pages of packages/llm/docs in both frameworks -->
<script lang="ts">
  import FrameworkTabs from './FrameworkTabs.svelte'
  import Problem from './Problem.svelte'
  import Prose from '../Prose.svelte'

  let { attributes = {} }: { attributes?: Record<string, string> } = $props()

  const pages = import.meta.glob<string>(
    '../../../packages/llm/docs/{react,svelte}/components/*/{props,parts,css,usage}.md',
    { query: '?raw', import: 'default' },
  )

  async function read(framework: string) {
    const { component, page = 'props' } = attributes
    const load = pages[`../../../packages/llm/docs/${framework}/components/${component}/${page}.md`]
    if (!load) throw new Error(`There is no ${framework} reference “${component}/${page}”.`)
    // The page around it already has a title.
    return (await load()).replace(/^# .*\n+/, '').replaceAll('{{ui}}', '@/components/ui')
  }
  const sources = $derived(Promise.all([read('react'), read('svelte')]))
</script>

{#await sources then [reactSource, svelteSource]}
  <!-- No heading ids: both tabs would repeat them. -->
  {#snippet react()}<div class="reference"><Prose source={reactSource} headerIds={false} nested /></div>{/snippet}
  {#snippet svelte()}<div class="reference"><Prose source={svelteSource} headerIds={false} nested /></div>{/snippet}
  <FrameworkTabs {attributes} {react} {svelte} />
{:catch error}
  <Problem>{error.message}</Problem>
{/await}

<style>
  .reference {
    padding: 20px 0;
    border-bottom: 1px solid var(--color-ruling);
    font: 400 16px/1.55 var(--font-sans);
  }
</style>
