# DatePicker / slots

Supply custom content.

```svelte
<script lang="ts">
  import { DatePicker } from '{{ui}}/date-picker'
  import { Field } from '{{ui}}/field'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">🚚</span> Delivery date{/snippet}
  <DatePicker />
</Field>
```
