# Toast / object

Use the assembled component.

```tsx
import { useState } from 'react'
import { Button } from '{{ui}}/button'
import { Toast, createToaster } from '{{ui}}/toast'

export default function ToastObject() {
  const [toaster] = useState(() => createToaster({ placement: 'top', max: 3, overlap: true }))
  return (
    <>
      <Button
        parts={{
          button: {
            onClick: () =>
              toaster.create({
                title: 'Saved',
                description: 'All changes stored.',
                duration: 3000,
              }),
          },
        }}
      >
        Save
      </Button>
      <Toast
        toaster={toaster}
        parts={{
          toaster: { label: 'Save status' },
          root: { className: 'save-toast' },
          closeTrigger: { 'aria-label': 'Dismiss notification' },
        }}
      />
    </>
  )
}
```
