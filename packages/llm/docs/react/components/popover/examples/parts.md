# Popover / parts

Customize individual parts.

```tsx
import { IconX } from '@tabler/icons-react'
import { Popover } from '{{ui}}/popover'

export default function PopoverParts() {
  return (
    <Popover.Root positioning={{ placement: 'bottom-start' }}>
      <Popover.Trigger>Share</Popover.Trigger>
      <Popover.Positioner>
        <Popover.Content>
          <Popover.Arrow>
            <Popover.ArrowTip />
          </Popover.Arrow>
          <header style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Popover.Title>Share document</Popover.Title>
            <Popover.CloseTrigger aria-label="Close">
              <IconX />
            </Popover.CloseTrigger>
          </header>
          <Popover.Description>Anyone with the link can view.</Popover.Description>
          <input aria-label="Link" readOnly value="https://example.com/d/42" />
        </Popover.Content>
      </Popover.Positioner>
    </Popover.Root>
  )
}
```
