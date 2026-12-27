<!-- React and Svelte tabs. Each shows its own fences; fences in other languages show in both. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import { Tabs } from '@spark/tabs/svelte.ts'

  let { children }: { children?: Snippet } = $props()
</script>

{#snippet react()}<div class="react">{@render children?.()}</div>{/snippet}
{#snippet svelte()}<div class="svelte">{@render children?.()}</div>{/snippet}

<Tabs
  label="Framework"
  items={[
    { value: 'react', label: 'React', content: react },
    { value: 'svelte', label: 'Svelte', content: svelte },
  ]}
  parts={{ root: { defaultValue: 'react' }, content: { style: 'padding: 0' } }}
/>

<style>
  /* The renderer puts the fence language on <pre> as a class. */
  .react :global(pre.svelte),
  .svelte :global(:is(pre.tsx, pre.jsx)) {
    display: none;
  }
</style>
