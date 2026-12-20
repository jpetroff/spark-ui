# Progress / parts

Customize individual parts.

```tsx
import { Progress } from '{{ui}}/progress'

export default function ProgressParts() {
  return (
    <Progress.Root defaultValue={64}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Progress.Label>Uploading 3 files</Progress.Label>
        <Progress.ValueText />
      </div>
      <Progress.Track>
        <Progress.Range />
      </Progress.Track>
      <small>About 20 seconds left</small>
    </Progress.Root>
  )
}
```
