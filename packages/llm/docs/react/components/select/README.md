# Select

Pick options from a dropdown. Supply items with unique values and labels. Control the selection with `value` and `onChange`, or use `parts.root.defaultValue` for an initial selection.

```tsx
import { Select } from '{{ui}}/select'
import { Field } from '{{ui}}/field'

;<Field label="Plan">
  <Select
    items={[
      { value: 'free', label: 'Free' },
      { value: 'pro', label: 'Pro' },
    ]}
  />
</Field>
```

The wrapper builds a collection, trigger, option popup and hidden select.

Registry item: `select-react`. See `guide installation` if missing.
