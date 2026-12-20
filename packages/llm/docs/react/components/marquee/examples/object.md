# Marquee / object

Use the assembled component.

```tsx
import { Marquee } from '{{ui}}/marquee'

export default function MarqueeObject() {
  return (
    <Marquee
      items={['Free shipping over €50', '30-day returns', 'Carbon-neutral delivery']}
      edges={false}
      parts={{
        root: { speed: 40, reverse: true, 'aria-label': 'Store benefits' },
        item: { className: 'benefit' },
      }}
    />
  )
}
```
