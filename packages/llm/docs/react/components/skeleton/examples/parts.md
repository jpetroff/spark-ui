# Skeleton / parts

Customize individual parts.

```tsx
import { Skeleton } from '{{ui}}/skeleton'

export default function SkeletonParts() {
  return (
    <Skeleton.Root label="Loading profile" style={{ display: 'flex', gap: 12 }}>
      <Skeleton.Icon round size={40} />
      <span style={{ flex: 1 }}>
        <Skeleton.Bar width={45} />
        <Skeleton.Bar width={70} />
      </span>
    </Skeleton.Root>
  )
}
```
