<script lang="ts">
  import { PinInput } from '@spark/pin-input/svelte.ts'
</script>

{#snippet label()}Card PIN{/snippet}

<PinInput
  {label}
  length={4}
  parts={{
    root: { mask: true, type: 'numeric', onValueComplete: ({ valueAsString }) => console.log(valueAsString) },
    hiddenInput: { name: 'pin' },
  }}
/>
