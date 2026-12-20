# Dialog / parts

Customize individual parts.

```tsx
import { IconX } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { Dialog } from '{{ui}}/dialog'

export default function DialogParts() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button variant="outline">Delete project</Button>
      </Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <header style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Dialog.Title>Delete project?</Dialog.Title>
            <Dialog.CloseTrigger asChild>
              <Button variant="ghost" icon={<IconX />} aria-label="Close" />
            </Dialog.CloseTrigger>
          </header>
          <Dialog.Description>This removes all files and cannot be undone.</Dialog.Description>
          <footer style={{ display: 'flex', gap: '0.5rem', justifyContent: 'end' }}>
            <Dialog.CloseTrigger asChild>
              <Button variant="ghost">Cancel</Button>
            </Dialog.CloseTrigger>
            <Button>Delete</Button>
          </footer>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  )
}
```
