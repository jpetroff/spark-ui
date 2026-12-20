# SegmentGroup

Choose one option from adjacent segments. Use short labels and stable values.

```tsx
import { SegmentGroup } from '{{ui}}/segment-group'
import { Fieldset } from '{{ui}}/fieldset'

;<Fieldset legend="Plan">
  <SegmentGroup
    items={[
      { value: 'free', label: 'Free' },
      { value: 'pro', label: 'Pro' },
    ]}
  />
</Fieldset>
```

The wrapper renders a labeled segment per item.

Registry item: `segment-group-react`. See `guide installation` if missing.
