# Clipboard

Copy text with visible feedback. Use a descriptive label and distinguish the copied state from the initial action.

```tsx
import { Clipboard } from '{{ui}}/clipboard'

;<Clipboard label="Invite" parts={{ root: { value: 'Join us' } }} />
```

The assembled control shows the value and copy feedback.

Registry item: `clipboard-react`. See `guide installation` if missing.
