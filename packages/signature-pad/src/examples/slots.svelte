<script lang="ts">
  import { SignaturePad } from '@spark/signature-pad/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">✍</span> Signature of the tenant{/snippet}
  <SignaturePad>
    {#snippet clearIcon()}⟲{/snippet}
  </SignaturePad>
</Field>
