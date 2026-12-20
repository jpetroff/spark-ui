# Listbox

Choose from a visible collection of options. Use stable values and distinguish focus from selection.

```tsx
import { Listbox } from '{{ui}}/listbox'
import { Field } from '{{ui}}/field'

;<Field label="Plan">
  <Listbox
    items={[
      { value: 'free', label: 'Free' },
      { value: 'pro', label: 'Pro' },
    ]}
  />
</Field>
```

Options are visible without opening a popup.

Registry item: `listbox-react`. See `guide installation` if missing.
