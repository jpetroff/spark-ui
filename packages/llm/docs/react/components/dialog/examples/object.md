# Dialog / object

Use the assembled component.

```tsx
import { Dialog } from '{{ui}}/dialog'

/** Text alone is a plain-text trigger: it carries no button look of its own. */
export default function DialogObject() {
  return (
    <Dialog
      title="Session expiring"
      description="You will be signed out in 2 minutes."
      trigger="Show warning"
      closeLabel="Stay signed in"
      parts={{
        root: { closeOnInteractOutside: false, onOpenChange: ({ open }) => console.log(open) },
        content: { className: 'warning-dialog', role: 'alertdialog' },
      }}
    />
  )
}
```
