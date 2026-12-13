<script lang="ts">
  import { SignaturePad } from '@spark/signature-pad/svelte.ts'
</script>

<SignaturePad>
  {#snippet label()}<span aria-hidden="true">✍</span> Signature of the tenant{/snippet}
  {#snippet clearIcon()}⟲{/snippet}
</SignaturePad>
