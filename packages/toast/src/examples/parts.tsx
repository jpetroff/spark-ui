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
          <Toast.Root>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'start' }}>
              <div>
                <Toast.Title>{toast.title}</Toast.Title>
                <Toast.Description>{toast.description}</Toast.Description>
              </div>
              {toast.action && <Toast.ActionTrigger>{toast.action.label}</Toast.ActionTrigger>}
              <Toast.CloseTrigger aria-label="Dismiss">
                <IconX />
              </Toast.CloseTrigger>
            </div>
          </Toast.Root>
        )}
      </Toaster>
    </>
  )
}
