<script lang="ts">
  import { Clipboard } from '@spark/clipboard/svelte.ts'
</script>

{#snippet apiKey()}API key{/snippet}

<Clipboard
  label={apiKey}
  copyLabel="Copy API key"
  copiedLabel="API key copied"
  parts={{
    root: { value: 'sk_live_51H8xQ2', timeout: 3000, onStatusChange: ({ copied }) => console.log(copied) },
    input: { class: 'secret-input' },
  }}
/>
