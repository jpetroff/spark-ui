<!--
  React and Svelte tabs. Around Markdown, each tab shows its own fences and the fences in other
  languages. The choice applies to every pair of tabs on the page.
-->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import { Tabs } from '@spark/tabs/svelte.ts'
  import { preferences } from '../lib/preferences.svelte'

  interface Props {
    attributes?: Record<string, string>
    children?: Snippet
    react?: Snippet
    svelte?: Snippet
  }
  let { attributes = {}, children, react = reactFences, svelte = svelteFences }: Props = $props()
</script>

{#snippet reactFences()}<div class="react flow">{@render children?.()}</div>{/snippet}
{#snippet svelteFences()}<div class="svelte flow">{@render children?.()}</div>{/snippet}

<div class="tabs" data-layout={attributes['data-layout']}>
  <Tabs
    label="Framework"
    items={[
      { value: 'react', label: 'React', content: react },
      { value: 'svelte', label: 'Svelte', content: svelte },
    ]}
    parts={{
      root: {
        value: preferences.framework,
        onValueChange: ({ value }) => (preferences.framework = value),
      },
      content: { style: 'padding: 0' },
    }}
  />
</div>

<style>
  .tabs :global([data-part='content'] > figure) {
    border-top: 0;
    border-radius: 0 0 var(--radius-site) var(--radius-site);
  }
  .react > :global(figure[data-lang='svelte']),
  .svelte > :global(:is(figure[data-lang='tsx'], figure[data-lang='jsx'])) {
    display: none;
  }
</style>
