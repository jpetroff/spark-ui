<script lang="ts">
  import { SignaturePad } from '@spark/signature-pad/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field.Root>
  <Field.Label>Sign here</Field.Label>
  <SignaturePad.Root drawing={{ size: 3, fill: 'currentColor' }}>
    <SignaturePad.Control>
      <SignaturePad.Segment />
      <SignaturePad.Guide />
    </SignaturePad.Control>
    <!-- The clear button sits under the pad, with a visible label. -->
    <SignaturePad.ClearTrigger><span aria-hidden="true">⌫</span> Start over</SignaturePad.ClearTrigger>
  </SignaturePad.Root>
</Field.Root>
