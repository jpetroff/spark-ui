# Avatar / parts

Customize individual parts.

```tsx
import { IconUser } from '@tabler/icons-react'
import { Avatar } from '{{ui}}/avatar'

const portrait =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#6b5b95"/><circle cx="32" cy="26" r="12" fill="#f3e9dc"/><rect x="14" y="42" width="36" height="22" rx="11" fill="#f3e9dc"/></svg>',
  )

export default function AvatarParts() {
  return (
    <div style={{ display: 'flex', gap: '0.75rem' }}>
      <Avatar.Root>
        <Avatar.Fallback>AL</Avatar.Fallback>
        <Avatar.Image src={portrait} alt="Ada Lovelace" />
      </Avatar.Root>
      <Avatar.Root>
        <Avatar.Fallback>
          <IconUser aria-label="Unknown user" />
        </Avatar.Fallback>
      </Avatar.Root>
    </div>
  )
}
```
