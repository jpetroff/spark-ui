<script lang="ts">
  import { Dialog } from '@spark/dialog/svelte.ts'
</script>

{#snippet title()}Session expiring{/snippet}
{#snippet description()}You will be signed out in 2 minutes.{/snippet}

<Dialog
  {title}
  {description}
  parts={{
    root: { closeOnInteractOutside: false, onOpenChange: ({ open }) => console.log(open) },
    content: { class: 'warning-dialog', role: 'alertdialog' },
  }}
/>
