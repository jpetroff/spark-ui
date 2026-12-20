# NumberInput / slots

Supply custom content.

```svelte
<script lang="ts">
  import { NumberInput } from '{{ui}}/number-input'
  import { Field } from '{{ui}}/field'
</script>

<Field>
  {#snippet label()}Quantity <small>(in stock: 12)</small>{/snippet}
  <NumberInput>
    {#snippet decrementIcon()}▾{/snippet}
    {#snippet incrementIcon()}▴{/snippet}
  </NumberInput>
</Field>
```
