<script lang="ts">
  import { Toc } from '@spark/toc/svelte.ts'
</script>

{#snippet title()}Chapters{/snippet}

<Toc
  {title}
  items={[
    { value: 'chapter-1', label: 'Getting started', depth: 2 },
    { value: 'chapter-2', label: 'Theming', depth: 2 },
    { value: 'chapter-2-1', label: 'Tokens', depth: 3 },
  ]}
  parts={{
    root: { onActiveChange: ({ activeItems }) => console.log(activeItems) },
    link: { class: 'chapter-link' },
  }}
/>
