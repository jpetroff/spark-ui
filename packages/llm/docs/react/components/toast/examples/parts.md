# Toast / parts

Customize individual parts.

```tsx
import { useState } from 'react'
import { IconX } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { Toast, Toaster, createToaster } from '{{ui}}/toast'

export default function ToastParts() {
  const [toaster] = useState(() => createToaster({ placement: 'bottom-end' }))
  return (
    <>
      <Button
        onClick={() =>
          toaster.create({
            title: 'Message archived',
            description: '1 conversation moved to Archive.',
            action: { label: 'Undo', onClick: () => console.log('undo') },
          })
        }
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
              {toast.action && (
                <Toast.ActionTrigger asChild>
                  <Button variant="secondary">{toast.action.label}</Button>
                </Toast.ActionTrigger>
              )}
              <Toast.CloseTrigger asChild>
                <Button variant="ghost" icon={<IconX />} aria-label="Dismiss" />
              </Toast.CloseTrigger>
            </div>
          </Toast.Root>
        )}
      </Toaster>
    </>
  )
}
```
