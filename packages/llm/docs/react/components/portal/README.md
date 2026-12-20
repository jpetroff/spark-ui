# Portal

Render children in another container. Check theme inheritance when moving content outside a styled subtree.

```tsx
import { Portal } from '{{ui}}/portal'

export default function Example() {
  return (
    <Portal>
      <p role="status">Saved</p>
    </Portal>
  )
}
```

container selects the mount target. disabled keeps children inline.

Registry item: `portal-react`. See `guide installation` if missing.
