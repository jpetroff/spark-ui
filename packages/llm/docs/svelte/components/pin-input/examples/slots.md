# PinInput / slots

Supply custom content.

```svelte
<script lang="ts">
  import { PinInput } from '{{ui}}/pin-input'
  import { Field } from '{{ui}}/field'
</script>

<Field>
  {#snippet label()}Code sent to <strong>+49 ••• 4821</strong>{/snippet}
  <PinInput />
</Field>
```
