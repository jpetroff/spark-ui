# Splitter

Resize adjacent panels. Give each panel a stable identifier and label its resize handle.

```tsx
import { Splitter } from '{{ui}}/splitter'

;<Splitter
  panels={[
    { id: 'a', content: 'Overview', size: 40 },
    { id: 'b', content: 'Details', size: 60 },
  ]}
/>
```

Resize handles separate the supplied panels.

Registry item: `splitter-react`. See `guide installation` if missing.
