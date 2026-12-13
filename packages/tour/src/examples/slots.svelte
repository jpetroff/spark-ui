<script lang="ts">
  import { Button } from '@spark/button/svelte.ts'
  import { Tour, useTour } from '@spark/tour/svelte.ts'

  const tour = useTour({
    steps: [
      {
        id: 'intro',
        type: 'dialog',
        title: 'What’s new',
        description: 'Dark mode is here.',
        actions: [{ label: 'Got it', action: 'dismiss' }],
      },
    ],
  })
</script>

<Button parts={{ button: { onclick: () => tour().start() } }}>What’s new</Button>
<Tour {tour}>
  {#snippet closeIcon()}✕{/snippet}
</Tour>
