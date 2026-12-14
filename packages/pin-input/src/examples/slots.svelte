<script lang="ts">
  import { PinInput } from '@spark/pin-input/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field>
  {#snippet label()}Code sent to <strong>+49 ••• 4821</strong>{/snippet}
  <PinInput />
</Field>
