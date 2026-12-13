<script lang="ts">
  import { Button } from '@spark/button/svelte.ts'
  import { Toast, createToaster } from '@spark/toast/svelte.ts'

  const toaster = createToaster({ placement: 'top', max: 3, overlap: true })
</script>

{#snippet title()}Saved{/snippet}
{#snippet description()}All changes stored.{/snippet}

<Button parts={{ button: { onclick: () => toaster.create({ title, description, duration: 3000 }) } }}>
  Save
</Button>
<Toast
  {toaster}
  parts={{
    toaster: { label: 'Save status' },
    root: { class: 'save-toast' },
    closeTrigger: { 'aria-label': 'Dismiss notification' },
  }}
/>
