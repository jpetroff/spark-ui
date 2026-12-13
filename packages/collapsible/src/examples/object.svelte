<script lang="ts">
  import { Collapsible } from '@spark/collapsible/svelte.ts'
</script>

{#snippet trigger()}Show details{/snippet}
{#snippet details()}Order #1042 ships from Berlin on Monday.{/snippet}

<Collapsible
  {trigger}
  children={details}
  parts={{
    root: { defaultOpen: true, onOpenChange: ({ open }) => console.log(open) },
    content: { class: 'order-details' },
  }}
/>
