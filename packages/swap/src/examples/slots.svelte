<script lang="ts">
  import { Swap } from '@spark/swap/svelte.ts'
</script>

<Swap parts={{ root: { swap: true } }}>
  {#snippet on()}<span aria-hidden="true">✓</span> Saved{/snippet}
  {#snippet off()}<span aria-hidden="true">…</span> Saving{/snippet}
</Swap>
