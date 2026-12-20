# RadioGroup

Pick one option from a visible group. Share a field name and label each option.

```tsx
import { RadioGroup } from '{{ui}}/radio-group'
import { Fieldset } from '{{ui}}/fieldset'

;<Fieldset legend="Plan">
  <RadioGroup
    items={[
      { value: 'free', label: 'Free' },
      { value: 'pro', label: 'Pro' },
    ]}
  />
</Fieldset>
```

Each option includes a label, control and form input.

Registry item: `radio-group-react`. See `guide installation` if missing.
