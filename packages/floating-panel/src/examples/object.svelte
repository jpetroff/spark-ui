<script lang="ts">
  import { FloatingPanel } from '@spark/floating-panel/svelte.ts'
</script>

{#snippet trigger()}Show inspector{/snippet}
{#snippet title()}Inspector{/snippet}
{#snippet body()}Select a layer to inspect it.{/snippet}

<FloatingPanel
  {trigger}
  {title}
  children={body}
  parts={{
    root: {
      defaultSize: { width: 280, height: 180 },
      minSize: { width: 200, height: 120 },
      onOpenChange: ({ open }) => console.log(open),
    },
    body: { class: 'inspector-body' },
  }}
/>
