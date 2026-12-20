# Accordion

Group expandable sections. Give items stable values and use parts.root for single or multiple expansion.

```tsx
import { Accordion } from '{{ui}}/accordion'

;<Accordion
  items={[
    { value: 'intro', label: 'Intro', content: 'Overview' },
    { value: 'more', label: 'More', content: 'Details' },
  ]}
/>
```

Each item supplies a trigger and an expandable content region.

Registry item: `accordion-react`. See `guide installation` if missing.
