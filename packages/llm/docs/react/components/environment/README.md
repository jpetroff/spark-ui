# EnvironmentProvider

Supply the document or shadow root used by descendants. Mount the target before rendering controls that need it.

```tsx
import { EnvironmentProvider } from '{{ui}}/environment'

export default function Example() {
  return (
    <EnvironmentProvider value={() => document}>
      <button type="button">Continue</button>
    </EnvironmentProvider>
  )
}
```

value accepts a root node or a function returning one. Omit it to use the current document.

Registry item: `environment-react`. See `guide installation` if missing.
