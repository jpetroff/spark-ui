<script lang="ts">
  import { NumberInput } from '@spark/number-input/svelte.ts'
</script>

<NumberInput>
  {#snippet label()}Quantity <small>(in stock: 12)</small>{/snippet}
  {#snippet decrementIcon()}▾{/snippet}
  {#snippet incrementIcon()}▴{/snippet}
</NumberInput>
