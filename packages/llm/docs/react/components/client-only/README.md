# ClientOnly

Defer browser-dependent children until mount. Provide a fallback to keep the layout stable during hydration.

```tsx
import { ClientOnly } from '{{ui}}/client-only'

export default function Example() {
  return (
    <ClientOnly>
      <p>Ready to use browser features.</p>
    </ClientOnly>
  )
}
```

children render after mount. fallback fills the initial render.

Registry item: `client-only-react`. See `guide installation` if missing.
