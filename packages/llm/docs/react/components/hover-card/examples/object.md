# HoverCard / object

Use the assembled component.

```tsx
import { HoverCard } from '{{ui}}/hover-card'

export default function HoverCardObject() {
  return (
    <HoverCard
      trigger="What is a registry?"
      children="A registry serves component source that the shadcn CLI copies into your project."
      parts={{
        root: { openDelay: 100, closeDelay: 300, positioning: { placement: 'top' } },
        trigger: { className: 'glossary-term' },
        content: { className: 'glossary-card' },
      }}
    />
  )
}
```
