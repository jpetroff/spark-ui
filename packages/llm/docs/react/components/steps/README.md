# Steps

Guide users through a sequence. Distinguish the active step from completion and handle navigation at the boundaries.

```tsx
import { Steps } from '{{ui}}/steps'

;<Steps
  items={[
    { title: 'Start', content: 'Overview' },
    { title: 'Finish', content: 'Details' },
  ]}
/>
```

The wrapper connects numbered steps to their content and navigation.

Registry item: `steps-react`. See `guide installation` if missing.
