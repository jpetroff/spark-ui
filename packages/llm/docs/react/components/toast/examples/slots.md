# Toast / slots

Supply custom content.

```tsx
import { useState } from 'react'
import { IconCircleCheck } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { Toast, createToaster } from '{{ui}}/toast'

export default function ToastSlots() {
  const [toaster] = useState(() => createToaster({ placement: 'bottom-end' }))
  // Toast content slots are filled per notification: title and description take any node.
  const notify = () =>
    toaster.create({
      title: (
        <>
          <IconCircleCheck aria-hidden="true" size="1em" /> Deployed
        </>
      ),
      description: (
        <>
          <code>main@4f2a9c</code> is live. <a href="#logs">View logs</a>
        </>
      ),
      type: 'success',
    })
  return (
    <>
      <Button parts={{ button: { onClick: notify } }}>Deploy</Button>
      <Toast toaster={toaster} />
    </>
  )
}
```
