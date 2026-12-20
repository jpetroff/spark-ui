# Toast

Announce short-lived status messages. Reuse a toaster instance and keep critical information available elsewhere.

```tsx
import { Toast, createToaster } from '{{ui}}/toast'

const toaster = createToaster({ placement: 'top' })
export function Notifications() {
  return <Toast toaster={toaster} />
}
```

Mount the region once. Call toaster.create to show a notification.

Registry item: `toast-react`. See `guide installation` if missing.
