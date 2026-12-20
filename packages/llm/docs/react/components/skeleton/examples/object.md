# Skeleton / object

Use the assembled component.

```tsx
import { Skeleton } from '{{ui}}/skeleton'

export default function SkeletonObject() {
  return (
    <Skeleton
      count={3}
      label="Loading results"
      parts={{ item: { className: 'result-row', width: '60%' } }}
    />
  )
}
```
