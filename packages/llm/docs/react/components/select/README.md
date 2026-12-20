# Select

Pick options from a dropdown. Supply items with unique values and labels and configure selection in parts.root.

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
