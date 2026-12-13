<script lang="ts">
  import { HoverCard } from '@spark/hover-card/svelte.ts'
</script>

{#snippet trigger()}What is a registry?{/snippet}
{#snippet definition()}A registry serves component source that the shadcn CLI copies into your project.{/snippet}

<HoverCard
  {trigger}
  children={definition}
  parts={{
    root: { openDelay: 100, closeDelay: 300, positioning: { placement: 'top' } },
    trigger: { class: 'glossary-term' },
    content: { class: 'glossary-card' },
  }}
/>
