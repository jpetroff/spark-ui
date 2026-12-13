<script lang="ts">
  import { Swap } from '@spark/swap/svelte.ts'
</script>

{#snippet on()}Online{/snippet}
{#snippet off()}Offline{/snippet}

<Swap
  {on}
  {off}
  parts={{
    root: { swap: navigator.onLine, title: 'Connection status' },
    onIndicator: { class: 'status-online' },
    offIndicator: { class: 'status-offline' },
  }}
/>
