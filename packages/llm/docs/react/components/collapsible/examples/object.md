# Collapsible / object

Use the assembled component.

```tsx
import { Collapsible } from '{{ui}}/collapsible'

export default function CollapsibleObject() {
  return (
    <Collapsible
      trigger="Show details"
      children="Order #1042 ships from Berlin on Monday."
      parts={{
        root: { defaultOpen: true, onOpenChange: ({ open }) => console.log(open) },
        content: { className: 'order-details' },
      }}
    />
  )
}
```
