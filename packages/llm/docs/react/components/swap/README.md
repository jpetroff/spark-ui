# Swap

Switch between two visual states. Keep an accessible text equivalent for each state.

```tsx
import { Swap } from '{{ui}}/swap'

;<Swap on="Saved" off="Unsaved" parts={{ root: { swap: true } }} />
```

Two indicators share one boolean state.

Registry item: `swap-react`. See `guide installation` if missing.
