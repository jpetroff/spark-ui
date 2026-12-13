<script lang="ts">
  import { Popover } from '@spark/popover/svelte.ts'
</script>

{#snippet title()}Keyboard shortcuts{/snippet}
{#snippet description()}Press ? anywhere to open this list.{/snippet}

<Popover
  {title}
  {description}
  parts={{
    root: {
      positioning: { placement: 'right', gutter: 12 },
      onOpenChange: ({ open }) => console.log(open),
    },
    content: { class: 'shortcut-popover' },
  }}
/>
