# ToggleGroup

Coordinate related toggle buttons. Choose single or multiple selection and label the group.

```tsx
import { ToggleGroup } from '{{ui}}/toggle-group'

;<ToggleGroup
  label="Days"
  items={[
    { value: 'sat', label: 'Sat' },
    { value: 'sun', label: 'Sun' },
  ]}
/>
```

A labeled group coordinates the toggle items.

Registry item: `toggle-group-react`. See `guide installation` if missing.
