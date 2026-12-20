# Select

Pick options from a dropdown. Supply items with unique values and labels and configure selection in parts.root.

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
