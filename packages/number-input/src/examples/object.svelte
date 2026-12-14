<script lang="ts">
  import { NumberInput } from '@spark/number-input/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

{#snippet label()}Price{/snippet}

<Field {label}>
  <NumberInput
    parts={{
      root: {
        defaultValue: '19.99',
        step: 0.5,
        min: 0,
        formatOptions: { style: 'currency', currency: 'EUR' },
        onValueChange: ({ valueAsNumber }) => console.log(valueAsNumber),
      },
      input: { name: 'price' },
    }}
  />
</Field>
