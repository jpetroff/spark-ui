# Popover / slots

Supply custom content.

```tsx
import { IconInfoCircle } from '@tabler/icons-react'
import { Popover } from '{{ui}}/popover'

export default function PopoverSlots() {
  return (
    <Popover
      trigger={<IconInfoCircle aria-label="About pricing" />}
      title="How billing works"
      description={
        <>
          You pay <strong>per seat</strong>, billed monthly.
        </>
      }
      closeLabel="Got it"
    >
      <a href="#pricing">See all plans</a>
    </Popover>
  )
}
```
