# Tabs

Switch between related panels. Provide a group label and keep tab values stable across renders.

```tsx
import { Tabs } from '{{ui}}/tabs'

;<Tabs
  label="Settings"
  items={[
    { value: 'intro', label: 'Intro', content: 'Overview' },
    { value: 'more', label: 'More', content: 'Details' },
  ]}
  parts={{ root: { defaultValue: 'intro' } }}
/>
```

The tab list and panels share item values.

Registry item: `tabs-react`. See `guide installation` if missing.
