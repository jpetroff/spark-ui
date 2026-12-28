<!-- React and Svelte source of an example, read from the files the preview runs. -->
<script lang="ts">
  import CodeBlock from './CodeBlock.svelte'
  import FrameworkTabs from './FrameworkTabs.svelte'
  import { loadSource } from '../lib/examples'

  let { example }: { example: string } = $props()

  const sources = $derived(
    Promise.all([loadSource(example, 'tsx'), loadSource(example, 'svelte')] as const),
  )
</script>

{#await sources then [tsx, svelte]}
  {#snippet reactCode()}{#if tsx}<CodeBlock lang="tsx" text={tsx} />{/if}{/snippet}
  {#snippet svelteCode()}{#if svelte}<CodeBlock lang="svelte" text={svelte} />{/if}{/snippet}
  {#if tsx && svelte}
    <FrameworkTabs react={reactCode} svelte={svelteCode} />
  {:else}
    {@render reactCode()}{@render svelteCode()}
  {/if}
{/await}
