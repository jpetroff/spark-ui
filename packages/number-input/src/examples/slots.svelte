<script lang="ts">
  import { NumberInput } from '@spark/number-input/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field>
  {#snippet label()}Quantity <small>(in stock: 12)</small>{/snippet}
  <NumberInput>
    {#snippet decrementIcon()}▾{/snippet}
    {#snippet incrementIcon()}▴{/snippet}
  </NumberInput>
</Field>
