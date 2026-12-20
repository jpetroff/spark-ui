# EnvironmentProvider / basic

Minimal usage.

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
