# Popover / object

Use the assembled component.

```tsx
import { Popover } from '{{ui}}/popover'

export default function PopoverObject() {
  return (
    <Popover
      title="Keyboard shortcuts"
      description="Press ? anywhere to open this list."
      trigger="Shortcuts"
      parts={{
        root: {
          positioning: { placement: 'right', gutter: 12 },
          onOpenChange: ({ open }) => console.log(open),
        },
        content: { className: 'shortcut-popover' },
      }}
    />
  )
}
```
