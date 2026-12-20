# Marquee / parts

Customize individual parts.

```tsx
import { Marquee } from '{{ui}}/marquee'

const partners = ['Acme', 'Globex', 'Initech', 'Umbrella', 'Hooli']

export default function MarqueeParts() {
  return (
    <Marquee.Root pauseOnInteraction aria-label="Partners">
      <Marquee.Edge side="start" />
      <Marquee.Viewport>
        <Marquee.Content>
          {partners.map((name) => (
            <Marquee.Item key={name}>
              <strong>{name}</strong>
              <span aria-hidden="true"> · </span>
            </Marquee.Item>
          ))}
        </Marquee.Content>
      </Marquee.Viewport>
      {/* Only a leading fade: the end edge is left out. */}
    </Marquee.Root>
  )
}
```
