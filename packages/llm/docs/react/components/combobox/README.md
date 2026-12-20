# Combobox

Filter a list by typing. Keep the search text separate from the selected item value and explain empty results.

```tsx
import { Combobox } from '{{ui}}/combobox'
import { Field } from '{{ui}}/field'

;<Field label="Plan">
  <Combobox
    items={[
      { value: 'free', label: 'Free' },
      { value: 'pro', label: 'Pro' },
    ]}
  />
</Field>
```

The wrapper builds the collection and connects the input to the popup.

Registry item: `combobox-react`. See `guide installation` if missing.
