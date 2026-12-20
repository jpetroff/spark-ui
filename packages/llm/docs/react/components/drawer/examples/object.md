# Drawer / object

Use the assembled component.

```tsx
import { Drawer } from '{{ui}}/drawer'

export default function DrawerObject() {
  return (
    <Drawer
      title="Cart"
      description="3 items, €42.00"
      trigger="Open cart"
      closeLabel="Close cart"
      showGrabber={false}
      parts={{
        root: { onOpenChange: ({ open }) => console.log(open) },
        content: { className: 'cart-drawer' },
      }}
    />
  )
}
```
