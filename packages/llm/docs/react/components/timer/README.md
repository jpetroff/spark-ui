# Timer

Display elapsed time or a countdown. Select units and expose only actions supported by the workflow.

```tsx
import { Timer } from '{{ui}}/timer'

;<Timer label="Break" parts={{ root: { countdown: true, startMs: 60000 } }} />
```

The assembled timer displays units and timer actions.

Registry item: `timer-react`. See `guide installation` if missing.
