# DateInput / slots

Supply custom content.

```svelte
<script lang="ts">
  import { DateInput } from '{{ui}}/date-input'
  import { Field } from '{{ui}}/field'
</script>

<Field>
  {#snippet label()}Start date <abbr title="required">*</abbr>{/snippet}
  <DateInput />
</Field>
```
