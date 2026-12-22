# Select

Pick options from a dropdown. Supply items with unique values and labels. Control the selection with `value` and `onchange`, or use `parts.root.defaultValue` for an initial selection.

```svelte
<script lang="ts">
  import { Select } from '{{ui}}/select'
  import { Field } from '{{ui}}/field'
</script>

<Field>
  {#snippet label()}Plan{/snippet}
  <Select items={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} />
</Field>
```

The wrapper builds a collection, trigger, option popup and hidden select.

Registry item: `select-svelte`. See `guide installation` if missing.
