import { useState } from 'react'
import { IconX } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Toast, Toaster, createToaster } from '@/components/ui/toast'

export default function ToastParts() {
  const [toaster] = useState(() => createToaster({ placement: 'bottom-end' }))
  return (
    <>
      <Button
        parts={{
          button: {
            onClick: () =>
              toaster.create({
                title: 'Message archived',
                description: '1 conversation moved to Archive.',
                action: { label: 'Undo', onClick: () => console.log('undo') },
              }),
          },
        }}
      >
        Archive
      </Button>
      <Toaster toaster={toaster} label="Notifications">
        {(toast) => (
          <Toast.Root data-combo="block">
            <div data-combo="mid multiline">
              <Toast.Title>{toast.title}</Toast.Title>
              <Toast.Description>{toast.description}</Toast.Description>
            </div>
            <div data-combo="trailing">
              {toast.action && <Toast.ActionTrigger>{toast.action.label}</Toast.ActionTrigger>}
              <Toast.CloseTrigger data-combo="block square" aria-label="Dismiss">
                <span data-slot="icon" aria-hidden="true">
                  <IconX />
                </span>
              </Toast.CloseTrigger>
            </div>
          </Toast.Root>
        )}
      </Toaster>
    </>
  )
}
