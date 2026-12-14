<script lang="ts">
  import { PinInput } from '@spark/pin-input/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

{#snippet label()}Card PIN{/snippet}

<Field {label}>
  <PinInput
    length={4}
    parts={{
      root: { mask: true, type: 'numeric', onValueComplete: ({ valueAsString }) => console.log(valueAsString) },
      hiddenInput: { name: 'pin' },
    }}
  />
</Field>
