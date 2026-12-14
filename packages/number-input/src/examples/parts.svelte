<script lang="ts">
  import { NumberInput } from '@spark/number-input/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field.Root>
  <Field.Label>Guests</Field.Label>
  <NumberInput.Root defaultValue="2" min={1} max={10}>
    <!-- Steppers grouped after the input instead of around it. -->
    <NumberInput.Control>
      <NumberInput.Input />
      <NumberInput.DecrementTrigger aria-label="Remove a guest">−</NumberInput.DecrementTrigger>
      <NumberInput.IncrementTrigger aria-label="Add a guest">+</NumberInput.IncrementTrigger>
    </NumberInput.Control>
    <small>Up to 10 guests per booking.</small>
  </NumberInput.Root>
</Field.Root>
