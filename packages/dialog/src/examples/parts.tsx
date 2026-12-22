import { IconX } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'

export default function DialogParts() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button variant="outline">Delete project</Button>
      </Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <header data-layout="modal-header row start between">
            <Dialog.Title>Delete project?</Dialog.Title>
            <Dialog.CloseTrigger asChild>
              <Button variant="inline" backdrop icon={<IconX />} aria-label="Close" />
            </Dialog.CloseTrigger>
          </header>
          <div data-layout="modal-content column">
            <Dialog.Description>This removes all files and cannot be undone.</Dialog.Description>
          </div>
          <footer data-layout="modal-footer row wrap">
            <Dialog.Context>
              {(dialog) => (
                <Button variant="ghost" onClick={() => dialog.setOpen(false)}>
                  Cancel
                </Button>
              )}
            </Dialog.Context>
            <Button>Delete</Button>
          </footer>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  )
}
