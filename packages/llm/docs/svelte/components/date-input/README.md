# DateInput

Enter a date using editable segments. Provide a field label and use the date value type shown in the example.

```svelte
<script lang="ts">
  import { DateInput } from '{{ui}}/date-input'
  import { Field } from '{{ui}}/field'
</script>

<Field>
  {#snippet label()}Birth date{/snippet}
  <DateInput />
</Field>
```

The segmented control includes a hidden input.

Registry item: `date-input-svelte`. See `guide installation` if missing.
