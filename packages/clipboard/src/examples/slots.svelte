<script lang="ts">
  import { Clipboard } from '@spark/clipboard/svelte.ts'
</script>

<Clipboard parts={{ root: { value: 'https://example.com/s/3f9a' } }}>
  {#snippet label()}Share link <small>(anyone with the link can view)</small>{/snippet}
  {#snippet icon()}🔗{/snippet}
  {#snippet copiedIcon()}📋{/snippet}
</Clipboard>
