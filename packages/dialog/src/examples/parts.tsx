import { IconX } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'

export default function DialogParts() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button.Root variant="outline">Delete project</Button.Root>
      </Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <header style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Dialog.Title>Delete project?</Dialog.Title>
            <Dialog.CloseTrigger aria-label="Close">
              <IconX />
            </Dialog.CloseTrigger>
          </header>
          <Dialog.Description>This removes all files and cannot be undone.</Dialog.Description>
          <footer style={{ display: 'flex', gap: '0.5rem', justifyContent: 'end' }}>
            <Dialog.CloseTrigger asChild>
              <Button.Root variant="ghost">Cancel</Button.Root>
            </Dialog.CloseTrigger>
            <Button.Root>Delete</Button.Root>
          </footer>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  )
}
