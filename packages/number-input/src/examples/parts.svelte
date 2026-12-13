<script lang="ts">
  import { NumberInput } from '@spark/number-input/svelte.ts'
</script>

<NumberInput.Root defaultValue="2" min={1} max={10}>
  <NumberInput.Label>Guests</NumberInput.Label>
  <!-- Steppers grouped after the input instead of around it. -->
  <NumberInput.Control>
    <NumberInput.Input />
    <NumberInput.DecrementTrigger aria-label="Remove a guest">−</NumberInput.DecrementTrigger>
    <NumberInput.IncrementTrigger aria-label="Add a guest">+</NumberInput.IncrementTrigger>
  </NumberInput.Control>
  <small>Up to 10 guests per booking.</small>
</NumberInput.Root>
